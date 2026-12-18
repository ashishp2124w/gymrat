import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { ScreenContainer } from "@/components";
import { COLORS } from "@/constants";
import { EXERCISE_PREVIEW_MAP, WORKOUT_PLANS } from "@/data";

const formatMuscle = (m: string) =>
  m.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());

export default function DailyWorkoutScreen() {
  const { dayId } = useLocalSearchParams<{ dayId: string }>();

  const day = WORKOUT_PLANS.flatMap((p) => p.schedule).find(
    (d) => d.id === dayId
  );

  if (!day) {
    return (
      <ScreenContainer edges={["top", "bottom"]}>
        <Pressable
          onPress={() => router.back()}
          className="h-10 w-10 items-center justify-center rounded-full border border-border bg-surface"
        >
          <Ionicons name="arrow-back" size={20} color={COLORS.textPrimary} />
        </Pressable>
        <View className="mt-10 items-center">
          <Text className="text-lg font-bold text-txt-primary">
            Workout Day Not Found
          </Text>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer edges={["top", "bottom"]} contentClassName="px-0 pt-0">
      {/* Header */}
      <View className="flex-row items-center justify-between px-5 py-3">
        <Pressable
          onPress={() => router.back()}
          className="h-10 w-10 items-center justify-center rounded-full border border-border bg-surface"
        >
          <Ionicons name="arrow-back" size={20} color={COLORS.textPrimary} />
        </Pressable>
        <Text className="text-sm font-bold uppercase tracking-widest text-txt-muted">
          {day.dayOfWeek}
        </Text>
        <View className="w-10" />
      </View>

      <ScrollView
        className="flex-1 px-5"
        contentContainerClassName="pb-28 pt-2"
        showsVerticalScrollIndicator={false}
      >
        <Text className="text-3xl font-extrabold text-txt-primary">
          {day.title}
        </Text>
        <Text className="mt-1 text-sm text-txt-secondary">
          {day.isRestDay
            ? "Rest & Recovery"
            : `${day.focus.map(formatMuscle).join(" · ")} · ~${day.estimatedMinutes} min`}
        </Text>

        {day.isRestDay ? (
          <View className="mt-6 items-center rounded-card border border-border bg-surface px-6 py-12">
            <Ionicons name="bed-outline" size={36} color={COLORS.accent} />
            <Text className="mt-4 text-lg font-bold text-txt-primary">
              Recovery Day
            </Text>
            <Text className="mt-2 text-center text-sm text-txt-secondary">
              Muscles grow while you rest. Stay hydrated and get quality sleep.
            </Text>
          </View>
        ) : (
          <View className="mt-6 gap-3">
            {day.exercises.map((item, idx) => {
              const meta = EXERCISE_PREVIEW_MAP[item.exerciseId];
              return (
                <View
                  key={`${item.exerciseId}-${idx}`}
                  className="flex-row items-center rounded-card border border-border bg-surface p-4"
                >
                  <View className="mr-3.5 h-11 w-11 items-center justify-center rounded-xl bg-accent/15">
                    <Text className="text-sm font-extrabold text-accent">
                      {idx + 1}
                    </Text>
                  </View>

                  <View className="flex-1">
                    <Text className="text-base font-bold text-txt-primary">
                      {meta?.name ?? item.exerciseId}
                    </Text>
                    <View className="mt-1 flex-row items-center gap-3">
                      <Text className="text-xs font-semibold text-accent">
                        {item.sets} × {item.reps}
                      </Text>
                      {item.restSeconds > 0 && (
                        <Text className="text-xs text-txt-muted">
                          Rest {item.restSeconds}s
                        </Text>
                      )}
                      {meta && (
                        <Text className="text-xs text-txt-secondary">
                          {formatMuscle(meta.muscleGroup)}
                        </Text>
                      )}
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>

      {!day.isRestDay && (
        <View className="border-t border-border bg-background px-5 py-4">
          <Pressable
            onPress={() =>
              router.push({
                pathname: "/workout/active",
                params: { dayId: day.id },
              })
            }
            className="h-14 flex-row items-center justify-center rounded-2xl bg-accent active:opacity-90"
          >
            <Ionicons name="play" size={18} color={COLORS.textOnAccent} />
            <Text className="ml-2 text-base font-extrabold text-background">
              Start Workout
            </Text>
          </Pressable>
        </View>
      )}
    </ScreenContainer>
  );
}
