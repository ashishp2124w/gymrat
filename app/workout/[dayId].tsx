import React from "react";
import { Pressable, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { ScreenContainer } from "@/components";
import { COLORS } from "@/constants";

export default function DailyWorkoutScreen() {
  const { dayId } = useLocalSearchParams<{ dayId: string }>();

  return (
    <ScreenContainer edges={["top", "bottom"]}>
      <View className="flex-row items-center justify-between py-2">
        <Pressable
          onPress={() => router.back()}
          className="h-10 w-10 items-center justify-center rounded-full border border-border bg-surface"
        >
          <Ionicons name="arrow-back" size={20} color={COLORS.textPrimary} />
        </Pressable>
        <Text className="text-base font-bold text-txt-primary">Daily Workout</Text>
        <View className="w-10" />
      </View>

      <View className="mt-6 rounded-card border border-border bg-surface p-5">
        <Text className="text-xs font-bold uppercase tracking-widest text-accent">
          Dynamic Route Active
        </Text>
        <Text className="mt-2 text-2xl font-extrabold text-txt-primary">
          {dayId ?? "workout-day"}
        </Text>
        <Text className="mt-2 text-sm leading-5 text-txt-secondary">
          Target exercises, sets, reps, rest durations, and muscle groups for
          this training day will be implemented in Phase 3 &amp; Phase 4.
        </Text>

        <Pressable
          onPress={() => router.push("/workout/active")}
          className="mt-6 h-12 flex-row items-center justify-center rounded-xl bg-accent"
        >
          <Ionicons name="play" size={16} color={COLORS.textOnAccent} />
          <Text className="ml-2 text-sm font-extrabold text-background">
            Launch Active Tracker
          </Text>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}
