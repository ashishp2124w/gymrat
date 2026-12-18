import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { RestTimer, ScreenContainer, SetTracker } from "@/components";
import { COLORS } from "@/constants";
import { EXERCISES, WORKOUT_PLANS } from "@/data";
import {
  getActivePlan,
  getTodayDayName,
  useUserStore,
  useWorkoutStore,
} from "@/store";
import type { CompletedExerciseLog, CompletedWorkoutRecord, LoggedSet } from "@/types";

interface ActiveExerciseState extends CompletedExerciseLog {
  restSeconds: number;
  targetReps: string;
}

const formatDuration = (totalSeconds: number) => {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
};

export default function ActiveWorkoutScreen() {
  const { dayId } = useLocalSearchParams<{ dayId?: string }>();

  const weightUnit = useUserStore((state) => state.preferences.weightUnit);
  const selectedPlanId = useWorkoutStore((state) => state.selectedPlanId);
  const addCompletedWorkout = useWorkoutStore(
    (state) => state.addCompletedWorkout
  );

  const activePlan = getActivePlan(selectedPlanId);
  const workoutDay = useMemo(() => {
    if (dayId) {
      const found = WORKOUT_PLANS.flatMap((p) => p.schedule).find(
        (d) => d.id === dayId
      );
      if (found) return found;
    }
    const todayName = getTodayDayName();
    return (
      activePlan.schedule.find((d) => d.dayOfWeek === todayName) ??
      activePlan.schedule[0]
    );
  }, [dayId, activePlan]);

  const [exercises, setExercises] = useState<ActiveExerciseState[]>(() =>
    workoutDay.exercises.map((target) => {
      const meta = EXERCISES.find((e) => e.id === target.exerciseId);

      return {
        exerciseId: target.exerciseId,
        exerciseName: meta?.name ?? target.exerciseId,
        restSeconds: target.restSeconds,
        targetReps: target.reps,
        skipped: false,
        sets: Array.from({ length: target.sets }, (_, i) => ({
          setNumber: i + 1,
          weightKg: 0,
          reps: 3,
          completed: false,
        })),
      };
    })
  );

  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [restRemaining, setRestRemaining] = useState(0);
  const [restTotal, setRestTotal] = useState(0);
  const [summary, setSummary] = useState<CompletedWorkoutRecord | null>(null);

  // Elapsed workout timer
  useEffect(() => {
    if (summary) return;
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [summary]);

  // Rest countdown timer
  useEffect(() => {
    if (restRemaining <= 0) return;
    const interval = setInterval(() => {
      setRestRemaining((prev) => {
        if (prev <= 1) {
          if (Platform.OS !== "web") {
            Haptics.notificationAsync(
              Haptics.NotificationFeedbackType.Success
            ).catch(() => {});
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [restRemaining]);

  const totalSets = exercises.reduce(
    (acc, ex) => (ex.skipped ? acc : acc + ex.sets.length),
    0
  );
  const completedSets = exercises.reduce(
    (acc, ex) =>
      ex.skipped ? acc : acc + ex.sets.filter((s) => s.completed).length,
    0
  );
  const progressPct =
    totalSets > 0 ? Math.round((completedSets / totalSets) * 100) : 0;

  const handleUpdateSet = (
    exIdx: number,
    setIdx: number,
    updates: Partial<LoggedSet>
  ) => {
    setExercises((prev) =>
      prev.map((ex, i) =>
        i !== exIdx
          ? ex
          : {
              ...ex,
              sets: ex.sets.map((s, j) =>
                j !== setIdx ? s : { ...s, ...updates }
              ),
            }
      )
    );
  };

  const handleToggleComplete = (exIdx: number, setIdx: number) => {
    const targetEx = exercises[exIdx];
    const wasCompleted = targetEx.sets[setIdx].completed;

    handleUpdateSet(exIdx, setIdx, { completed: !wasCompleted });

    if (!wasCompleted && targetEx.restSeconds > 0) {
      setRestTotal(targetEx.restSeconds);
      setRestRemaining(targetEx.restSeconds);
    }
  };

  const handleToggleSkipExercise = (exIdx: number) => {
    setExercises((prev) =>
      prev.map((ex, i) =>
        i !== exIdx ? ex : { ...ex, skipped: !ex.skipped }
      )
    );
  };

  const handleFinishWorkout = () => {
    const totalVolumeKg = exercises.reduce((sum, ex) => {
      if (ex.skipped) return sum;
      return (
        sum +
        ex.sets.reduce(
          (setSum, s) => (s.completed ? setSum + s.weightKg * s.reps : setSum),
          0
        )
      );
    }, 0);

    const record: CompletedWorkoutRecord = {
      id: `wk-${Date.now()}`,
      planId: activePlan.id,
      dayId: workoutDay.id,
      title: workoutDay.title,
      date: new Date().toISOString(),
      durationSeconds: elapsedSeconds,
      totalVolumeKg,
      exercises: exercises.map(({ exerciseId, exerciseName, sets, skipped }) => ({
        exerciseId,
        exerciseName,
        sets,
        skipped,
      })),
    };

    addCompletedWorkout(record);
    setSummary(record);
  };

  const handleCancel = () => {
    Alert.alert("Discard Workout?", "Your current progress will not be saved.", [
      { text: "Keep Training", style: "cancel" },
      { text: "Discard", style: "destructive", onPress: () => router.back() },
    ]);
  };

  // ================= COMPLETION SUMMARY =================
  if (summary) {
    return (
      <ScreenContainer
        edges={["top", "bottom"]}
        contentClassName="justify-between pb-6"
      >
        <View className="mt-10 items-center">
          <View className="mb-5 h-20 w-20 items-center justify-center rounded-3xl bg-accent/15 border border-accent/40">
            <Ionicons name="trophy" size={40} color={COLORS.accent} />
          </View>
          <Text className="text-xs font-bold uppercase tracking-widest text-accent">
            Workout Complete
          </Text>
          <Text className="mt-2 text-3xl font-extrabold text-txt-primary">
            {summary.title}
          </Text>
          <Text className="mt-1 text-sm text-txt-secondary">
            Great work! Your session has been saved locally.
          </Text>

          <View className="mt-8 w-full flex-row gap-3">
            <View className="flex-1 items-center rounded-card border border-border bg-surface p-4">
              <Text className="text-xs font-bold uppercase text-txt-muted">
                Duration
              </Text>
              <Text className="mt-1 text-xl font-extrabold text-txt-primary">
                {formatDuration(summary.durationSeconds)}
              </Text>
            </View>
            <View className="flex-1 items-center rounded-card border border-border bg-surface p-4">
              <Text className="text-xs font-bold uppercase text-txt-muted">
                Sets Done
              </Text>
              <Text className="mt-1 text-xl font-extrabold text-accent">
                {completedSets}
              </Text>
            </View>
            <View className="flex-1 items-center rounded-card border border-border bg-surface p-4">
              <Text className="text-xs font-bold uppercase text-txt-muted">
                Volume
              </Text>
              <Text className="mt-1 text-xl font-extrabold text-txt-primary">
                {Math.round(summary.totalVolumeKg)} {weightUnit}
              </Text>
            </View>
          </View>
        </View>

        <Pressable
          onPress={() => router.replace("/(tabs)")}
          className="h-14 items-center justify-center rounded-2xl bg-accent active:opacity-90"
        >
          <Text className="text-base font-extrabold text-background">
            Done
          </Text>
        </Pressable>
      </ScreenContainer>
    );
  }

  // ================= ACTIVE TRACKER =================
  return (
    <ScreenContainer edges={["top", "bottom"]} contentClassName="px-0 pt-0">
      {/* Top Bar */}
      <View className="border-b border-border px-5 pt-2 pb-3">
        <View className="flex-row items-center justify-between">
          <Pressable
            onPress={handleCancel}
            className="h-10 w-10 items-center justify-center rounded-full border border-border bg-surface"
          >
            <Ionicons name="close" size={20} color={COLORS.textPrimary} />
          </Pressable>

          <View className="items-center">
            <Text className="text-xs font-bold uppercase tracking-widest text-accent">
              {workoutDay.title}
            </Text>
            <Text className="text-base font-extrabold text-txt-primary">
              {formatDuration(elapsedSeconds)}
            </Text>
          </View>

          <Pressable
            onPress={handleFinishWorkout}
            className="rounded-xl bg-accent px-4 py-2 active:opacity-90"
          >
            <Text className="text-xs font-extrabold text-background">
              Finish
            </Text>
          </Pressable>
        </View>

        {/* Progress Bar */}
        <View className="mt-3 flex-row items-center gap-3">
          <View className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-muted">
            <View
              className="h-full rounded-full bg-accent"
              style={{ width: `${progressPct}%` }}
            />
          </View>
          <Text className="text-xs font-bold text-txt-secondary">
            {completedSets}/{totalSets} sets
          </Text>
        </View>
      </View>

      {/* Rest Timer Banner */}
      <View className="pt-3">
        <RestTimer
          remainingSeconds={restRemaining}
          totalSeconds={restTotal}
          onAdjust={(delta) =>
            setRestRemaining((prev) => Math.max(0, prev + delta))
          }
          onSkip={() => setRestRemaining(0)}
        />
      </View>

      {/* Exercise List */}
      <ScrollView
        className="flex-1 px-5"
        contentContainerClassName="pb-12 gap-4"
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {exercises.map((ex, exIdx) => (
          <View
            key={`${ex.exerciseId}-${exIdx}`}
            className={`rounded-card border p-4 ${
              ex.skipped
                ? "border-border bg-surface/40 opacity-60"
                : "border-border bg-surface"
            }`}
          >
            <View className="flex-row items-center justify-between">
              <View className="flex-1 pr-2">
                <Text className="text-base font-extrabold text-txt-primary">
                  {exIdx + 1}. {ex.exerciseName}
                </Text>
                <Text className="mt-0.5 text-xs text-txt-muted">
                  Target: {ex.sets.length} × {ex.targetReps}
                  {ex.restSeconds > 0 ? ` · Rest ${ex.restSeconds}s` : ""}
                </Text>
              </View>

              <Pressable
                onPress={() => handleToggleSkipExercise(exIdx)}
                className="rounded-lg border border-border-strong bg-surface-elevated px-2.5 py-1.5"
              >
                <Text className="text-[11px] font-bold text-txt-secondary">
                  {ex.skipped ? "Resume" : "Skip"}
                </Text>
              </Pressable>
            </View>

            {!ex.skipped && (
              <SetTracker
                sets={ex.sets}
                weightUnit={weightUnit}
                onUpdateSet={(setIdx, updates) =>
                  handleUpdateSet(exIdx, setIdx, updates)
                }
                onToggleComplete={(setIdx) =>
                  handleToggleComplete(exIdx, setIdx)
                }
              />
            )}
          </View>
        ))}
      </ScrollView>
    </ScreenContainer>
  );
}
