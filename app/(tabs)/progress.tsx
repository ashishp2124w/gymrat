import React, { useMemo, useState } from "react";
import {
  Alert,
  Modal,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Svg, { Circle, Line, Polyline, Rect } from "react-native-svg";
import { ProgressCard, ScreenContainer } from "@/components";
import { COLORS } from "@/constants";
import { useUserStore, useWorkoutStore } from "@/store";

export default function ProgressScreen() {
  const profile = useUserStore((state) => state.profile);
  const weightUnit = useUserStore((state) => state.preferences.weightUnit);
  const updateProfile = useUserStore((state) => state.updateProfile);

  const completedWorkouts = useWorkoutStore((state) => state.completedWorkouts);
  const weightHistory = useWorkoutStore((state) => state.weightHistory);
  const addWeightEntry = useWorkoutStore((state) => state.addWeightEntry);

  const [weightModalVisible, setWeightModalVisible] = useState(false);
  const [newWeight, setNewWeight] = useState("");

  // Weekly frequency
  const weeklyCount = useMemo(() => {
    return completedWorkouts.filter((w) => {
      const diffDays =
        (Date.now() - new Date(w.date).getTime()) / (1000 * 60 * 60 * 24);
      return diffDays <= 7;
    }).length;
  }, [completedWorkouts]);

  // Weight points (include current profile weight as baseline if history is empty)
  const weightPoints = useMemo(() => {
    if (weightHistory.length > 0) return weightHistory.slice(-7);
    if (profile?.weightKg) {
      return [
        {
          id: "baseline",
          date: profile.createdAt,
          weightKg: profile.weightKg,
        },
      ];
    }
    return [];
  }, [weightHistory, profile]);

  // Personal Records (max weight per exercise)
  const personalRecords = useMemo(() => {
    const map = new Map<string, { name: string; maxWeight: number; reps: number }>();
    for (const wk of completedWorkouts) {
      for (const ex of wk.exercises) {
        if (ex.skipped) continue;
        for (const s of ex.sets) {
          if (!s.completed || s.weightKg <= 0) continue;
          const prev = map.get(ex.exerciseId);
          if (!prev || s.weightKg > prev.maxWeight) {
            map.set(ex.exerciseId, {
              name: ex.exerciseName,
              maxWeight: s.weightKg,
              reps: s.reps,
            });
          }
        }
      }
    }
    return Array.from(map.values()).slice(0, 6);
  }, [completedWorkouts]);

  // Recent volume bars (last 6 workouts, chronological)
  const volumeBars = useMemo(() => {
    return completedWorkouts.slice(0, 6).reverse();
  }, [completedWorkouts]);

  const handleSaveWeight = () => {
    const parsed = Number(newWeight);
    if (!newWeight.trim() || Number.isNaN(parsed) || parsed < 30 || parsed > 300) {
      Alert.alert("Invalid Weight", "Enter a valid weight between 30 and 300.");
      return;
    }
    addWeightEntry(parsed);
    updateProfile({ weightKg: parsed });
    setNewWeight("");
    setWeightModalVisible(false);
  };

  // SVG chart dimensions
  const chartW = 290;
  const chartH = 110;

  const renderWeightChart = () => {
    if (weightPoints.length === 0) {
      return (
        <Text className="py-6 text-center text-xs text-txt-muted">
          Log your weight to see your trend.
        </Text>
      );
    }

    const weights = weightPoints.map((p) => p.weightKg);
    const minW = Math.min(...weights) - 2;
    const maxW = Math.max(...weights) + 2;
    const range = Math.max(maxW - minW, 1);

    const coords = weightPoints.map((p, idx) => {
      const x =
        weightPoints.length === 1
          ? chartW / 2
          : (idx / (weightPoints.length - 1)) * (chartW - 24) + 12;
      const y =
        chartH - 16 - ((p.weightKg - minW) / range) * (chartH - 32);
      return { x, y, val: p.weightKg };
    });

    const pointsStr = coords.map((c) => `${c.x},${c.y}`).join(" ");

    return (
      <View className="mt-3 items-center">
        <Svg width={chartW} height={chartH}>
          <Line
            x1="0"
            y1={chartH - 16}
            x2={chartW}
            y2={chartH - 16}
            stroke={COLORS.border}
            strokeWidth="1"
          />
          {coords.length > 1 && (
            <Polyline
              fill="none"
              stroke={COLORS.accent}
              strokeWidth="2.5"
              points={pointsStr}
            />
          )}
          {coords.map((c, i) => (
            <Circle
              key={i}
              cx={c.x}
              cy={c.y}
              r="4.5"
              fill={COLORS.accent}
              stroke={COLORS.background}
              strokeWidth="2"
            />
          ))}
        </Svg>
      </View>
    );
  };

  const renderVolumeChart = () => {
    if (volumeBars.length === 0) {
      return (
        <Text className="py-6 text-center text-xs text-txt-muted">
          Complete a workout to see your volume progression.
        </Text>
      );
    }

    const maxVol = Math.max(...volumeBars.map((b) => b.totalVolumeKg), 100);
    const barW = 28;
    const gap = (chartW - volumeBars.length * barW) / (volumeBars.length + 1);

    return (
      <View className="mt-3 items-center">
        <Svg width={chartW} height={chartH}>
          <Line
            x1="0"
            y1={chartH - 12}
            x2={chartW}
            y2={chartH - 12}
            stroke={COLORS.border}
            strokeWidth="1"
          />
          {volumeBars.map((b, i) => {
            const h = Math.max(
              6,
              ((b.totalVolumeKg / maxVol) * (chartH - 24))
            );
            const x = gap + i * (barW + gap);
            const y = chartH - 12 - h;
            return (
              <Rect
                key={b.id}
                x={x}
                y={y}
                width={barW}
                height={h}
                rx={6}
                fill={COLORS.accent}
              />
            );
          })}
        </Svg>
      </View>
    );
  };

  return (
    <ScreenContainer scrollable>
      <View className="flex-row items-center justify-between pt-2">
        <View>
          <Text className="text-2xl font-extrabold text-txt-primary">
            Progress
          </Text>
          <Text className="mt-0.5 text-xs text-txt-muted">
            Your local training analytics
          </Text>
        </View>
        <Pressable
          onPress={() => {
            setNewWeight(profile?.weightKg ? String(profile.weightKg) : "");
            setWeightModalVisible(true);
          }}
          className="flex-row items-center rounded-xl bg-accent px-3.5 py-2 active:opacity-90"
        >
          <Ionicons name="add" size={16} color={COLORS.textOnAccent} />
          <Text className="ml-1 text-xs font-extrabold text-background">
            Log Weight
          </Text>
        </Pressable>
      </View>

      {/* Top Metrics */}
      <View className="mt-5 flex-row gap-3">
        <ProgressCard
          label="Total Workouts"
          value={String(completedWorkouts.length)}
          subtitle="All-time sessions"
          icon="barbell-outline"
          accentValue
        />
        <ProgressCard
          label="This Week"
          value={`${weeklyCount}`}
          subtitle="Last 7 days"
          icon="flame-outline"
        />
      </View>

      {/* Body Weight Chart */}
      <View className="mt-4 rounded-card border border-border bg-surface p-4">
        <View className="flex-row items-center justify-between">
          <Text className="text-xs font-bold uppercase tracking-widest text-txt-muted">
            Body Weight Trend
          </Text>
          <Text className="text-sm font-extrabold text-accent">
            {profile?.weightKg ?? "--"} {weightUnit}
          </Text>
        </View>
        {renderWeightChart()}
      </View>

      {/* Volume Progression Chart */}
      <View className="mt-4 rounded-card border border-border bg-surface p-4">
        <View className="flex-row items-center justify-between">
          <Text className="text-xs font-bold uppercase tracking-widest text-txt-muted">
            Volume Progression
          </Text>
          <Text className="text-xs font-semibold text-txt-secondary">
            Recent sessions ({weightUnit})
          </Text>
        </View>
        {renderVolumeChart()}
      </View>

      {/* Personal Records */}
      <Text className="mb-2.5 mt-6 text-xs font-bold uppercase tracking-widest text-txt-muted">
        Personal Records
      </Text>
      {personalRecords.length === 0 ? (
        <View className="rounded-card border border-border bg-surface p-5">
          <Text className="text-center text-xs text-txt-muted">
            Log weights during your workouts to unlock Personal Records.
          </Text>
        </View>
      ) : (
        <View className="gap-2.5">
          {personalRecords.map((pr) => (
            <View
              key={pr.name}
              className="flex-row items-center justify-between rounded-2xl border border-border bg-surface px-4 py-3.5"
            >
              <View className="flex-row items-center">
                <Ionicons name="trophy-outline" size={18} color={COLORS.accent} />
                <Text className="ml-3 text-sm font-bold text-txt-primary">
                  {pr.name}
                </Text>
              </View>
              <Text className="text-sm font-extrabold text-accent">
                {pr.maxWeight} {weightUnit} × {pr.reps}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Workout History */}
      <Text className="mb-2.5 mt-6 text-xs font-bold uppercase tracking-widest text-txt-muted">
        Workout History
      </Text>
      {completedWorkouts.length === 0 ? (
        <View className="rounded-card border border-border bg-surface p-5">
          <Text className="text-center text-xs text-txt-muted">
            No completed workouts yet. Start a session from Home!
          </Text>
        </View>
      ) : (
        <View className="gap-2.5">
          {completedWorkouts.slice(0, 10).map((wk) => (
            <View
              key={wk.id}
              className="flex-row items-center justify-between rounded-2xl border border-border bg-surface px-4 py-3.5"
            >
              <View>
                <Text className="text-sm font-bold text-txt-primary">
                  {wk.title}
                </Text>
                <Text className="mt-0.5 text-xs text-txt-muted">
                  {new Date(wk.date).toLocaleDateString()} ·{" "}
                  {Math.round(wk.durationSeconds / 60)} min
                </Text>
              </View>
              <Text className="text-xs font-extrabold text-accent">
                {Math.round(wk.totalVolumeKg)} {weightUnit}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Log Weight Modal */}
      <Modal
        visible={weightModalVisible}
        animationType="fade"
        transparent
        onRequestClose={() => setWeightModalVisible(false)}
      >
        <View className="flex-1 items-center justify-center bg-black/80 px-6">
          <View className="w-full rounded-card border border-border bg-surface p-5">
            <Text className="text-lg font-extrabold text-txt-primary">
              Update Body Weight
            </Text>
            <Text className="mt-1 text-xs text-txt-secondary">
              Enter your current weight in {weightUnit}.
            </Text>

            <TextInput
              value={newWeight}
              onChangeText={setNewWeight}
              placeholder="e.g. 75.5"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="decimal-pad"
              autoFocus
              className="mt-4 h-12 rounded-xl border border-border bg-background px-4 text-base font-bold text-txt-primary"
            />

            <View className="mt-5 flex-row gap-3">
              <Pressable
                onPress={() => setWeightModalVisible(false)}
                className="flex-1 h-11 items-center justify-center rounded-xl border border-border-strong bg-surface-elevated"
              >
                <Text className="text-xs font-bold text-txt-secondary">
                  Cancel
                </Text>
              </Pressable>
              <Pressable
                onPress={handleSaveWeight}
                className="flex-1 h-11 items-center justify-center rounded-xl bg-accent"
              >
                <Text className="text-xs font-extrabold text-background">
                  Save
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}
