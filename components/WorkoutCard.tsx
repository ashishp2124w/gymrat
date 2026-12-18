import React from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants";
import type { WorkoutDay } from "@/types";

interface WorkoutCardProps {
  day: WorkoutDay;
  badgeText?: string;
  onStart?: () => void;
  onPressDetails?: () => void;
}

const formatMuscle = (m: string) =>
  m.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());

export function WorkoutCard({
  day,
  badgeText = "Today's Workout",
  onStart,
  onPressDetails,
}: WorkoutCardProps) {
  if (day.isRestDay) {
    return (
      <View className="rounded-card border border-border bg-surface p-5">
        <View className="flex-row items-center justify-between">
          <View className="rounded-full bg-surface-elevated px-3 py-1">
            <Text className="text-[11px] font-bold uppercase tracking-wider text-txt-secondary">
              {badgeText}
            </Text>
          </View>
          <Ionicons name="bed-outline" size={20} color={COLORS.accent} />
        </View>
        <Text className="mt-4 text-2xl font-extrabold text-txt-primary">
          Rest &amp; Recovery
        </Text>
        <Text className="mt-1 text-sm text-txt-secondary">
          Focus on hydration, sleep, and light mobility today.
        </Text>
      </View>
    );
  }

  const focusLabel = day.focus.map(formatMuscle).join(" · ");

  return (
    <View className="rounded-card border border-border bg-surface p-5">
      <View className="flex-row items-center justify-between">
        <View className="rounded-full bg-accent/15 px-3 py-1">
          <Text className="text-[11px] font-bold uppercase tracking-wider text-accent">
            {badgeText}
          </Text>
        </View>
        <View className="flex-row items-center">
          <Ionicons name="time-outline" size={14} color={COLORS.textSecondary} />
          <Text className="ml-1 text-xs font-semibold text-txt-secondary">
            ~{day.estimatedMinutes} min
          </Text>
        </View>
      </View>

      <Text className="mt-4 text-2xl font-extrabold text-txt-primary">
        {day.title}
      </Text>
      <Text className="mt-1 text-sm text-txt-secondary">{focusLabel}</Text>

      <View className="mt-4 flex-row items-center gap-4">
        <View className="flex-row items-center">
          <Ionicons name="barbell-outline" size={15} color={COLORS.accent} />
          <Text className="ml-1.5 text-xs font-semibold text-txt-primary">
            {day.exercises.length} Exercises
          </Text>
        </View>
        <View className="flex-row items-center">
          <Ionicons name="layers-outline" size={15} color={COLORS.accent} />
          <Text className="ml-1.5 text-xs font-semibold text-txt-primary">
            {day.exercises.reduce((acc, ex) => acc + ex.sets, 0)} Total Sets
          </Text>
        </View>
      </View>

      <View className="mt-5 flex-row gap-3">
        {onStart && (
          <Pressable
            onPress={onStart}
            className="h-12 flex-1 flex-row items-center justify-center rounded-xl bg-accent active:opacity-90"
          >
            <Ionicons name="play" size={16} color={COLORS.textOnAccent} />
            <Text className="ml-2 text-sm font-extrabold text-background">
              Start Workout
            </Text>
          </Pressable>
        )}
        {onPressDetails && (
          <Pressable
            onPress={onPressDetails}
            className="h-12 items-center justify-center rounded-xl border border-border-strong bg-surface-elevated px-4 active:opacity-80"
          >
            <Text className="text-sm font-semibold text-txt-primary">
              View
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}
