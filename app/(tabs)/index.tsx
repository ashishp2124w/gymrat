import React from "react";
import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { ScreenContainer, WeeklyCalendar, WorkoutCard } from "@/components";
import { COLORS, TRANSLATIONS } from "@/constants";
import {
  getActivePlan,
  getTodayDayName,
  useUserStore,
  useWorkoutStore,
} from "@/store";
import { calculateWorkoutStreak } from "@/utils";

export default function HomeScreen() {
  const profile = useUserStore((state) => state.profile);
  const weightUnit = useUserStore((state) => state.preferences.weightUnit);
  const language = useUserStore((state) => state.preferences.language ?? "en");
  const t = TRANSLATIONS[language];
  const selectedPlanId = useWorkoutStore((state) => state.selectedPlanId);
  const completedWorkouts = useWorkoutStore((state) => state.completedWorkouts);

  const activePlan = getActivePlan(selectedPlanId);
  const todayName = getTodayDayName();
  const todayWorkout =
    activePlan.schedule.find((d) => d.dayOfWeek === todayName) ??
    activePlan.schedule[0];

  const todayFormatted = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  const targetDays = activePlan.daysPerWeek;
  const completedThisWeek = completedWorkouts.filter((w) => {
    const diffDays =
      (Date.now() - new Date(w.date).getTime()) / (1000 * 60 * 60 * 24);
    return diffDays <= 7;
  });
  const completedDayIds = completedThisWeek.map((w) => w.dayId);
  const weeklyPct = Math.min(
    100,
    Math.round((completedThisWeek.length / Math.max(targetDays, 1)) * 100)
  );
  const streak = calculateWorkoutStreak(completedWorkouts);

  return (
    <ScreenContainer scrollable>
      {/* Header */}
      <View className="flex-row items-center justify-between pt-2">
        <View>
          <Text className="text-xs font-semibold uppercase tracking-widest text-txt-muted">
            {todayFormatted}
          </Text>
          <Text className="mt-1 text-2xl font-extrabold text-txt-primary">
            {t.hey}{" "}
            <Text className="text-accent">{profile?.name ?? "Athlete"}</Text>
          </Text>
        </View>
        <View className="flex-row items-center gap-2.5">
          <View className="flex-row items-center rounded-full border border-accent/40 bg-accent/15 px-3 py-1.5">
            <Ionicons name="flame" size={14} color={COLORS.accent} />
            <Text className="ml-1 text-xs font-extrabold text-accent">
              {streak}d
            </Text>
          </View>
          <Pressable
            onPress={() => router.push("/(tabs)/profile")}
            className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface-elevated"
          >
            <Ionicons name="person-outline" size={20} color={COLORS.accent} />
          </Pressable>
        </View>
      </View>

      {/* Today's Workout */}
      <View className="mt-5">
        <WorkoutCard
          day={todayWorkout}
          badgeText={`${todayWorkout.dayOfWeek} · ${activePlan.name}`}
          onStart={
            todayWorkout.isRestDay
              ? undefined
              : () =>
                  router.push({
                    pathname: "/workout/active",
                    params: { dayId: todayWorkout.id },
                  })
          }
          onPressDetails={() =>
            router.push({
              pathname: "/workout/[dayId]",
              params: { dayId: todayWorkout.id },
            })
          }
        />
      </View>

      {/* Weekly Calendar Strip */}
      <View className="mt-4">
        <WeeklyCalendar
          schedule={activePlan.schedule}
          todayName={todayName}
          completedDayIds={completedDayIds}
          onSelectDay={(day) =>
            router.push({
              pathname: "/workout/[dayId]",
              params: { dayId: day.id },
            })
          }
        />
      </View>

      {/* Weekly Progress & Body Weight */}
      <View className="mt-4 flex-row gap-3">
        <View className="flex-1 rounded-card border border-border bg-surface p-4">
          <View className="flex-row items-center justify-between">
            <Text className="text-xs font-bold uppercase tracking-wider text-txt-muted">
              {t.weeklyGoal}
            </Text>
            <Ionicons name="flame" size={16} color={COLORS.accent} />
          </View>
          <Text className="mt-2 text-2xl font-extrabold text-txt-primary">
            {completedThisWeek.length}
            <Text className="text-sm font-semibold text-txt-muted">
              {" "}
              / {targetDays}
            </Text>
          </Text>
          <View className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
            <View
              className="h-full rounded-full bg-accent"
              style={{ width: `${weeklyPct}%` }}
            />
          </View>
        </View>

        <Pressable
          onPress={() => router.push("/(tabs)/progress")}
          className="flex-1 rounded-card border border-border bg-surface p-4 active:opacity-85"
        >
          <View className="flex-row items-center justify-between">
            <Text className="text-xs font-bold uppercase tracking-wider text-txt-muted">
              {t.bodyWeight}
            </Text>
            <Ionicons name="scale-outline" size={16} color={COLORS.accent} />
          </View>
          <Text className="mt-2 text-2xl font-extrabold text-txt-primary">
            {profile?.weightKg ?? "--"}{" "}
            <Text className="text-sm font-semibold text-txt-muted">
              {weightUnit}
            </Text>
          </Text>
          <Text className="mt-2 text-[11px] font-medium text-accent">
            {t.tapToTrack}
          </Text>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}
