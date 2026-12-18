import React from "react";
import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { ScreenContainer } from "@/components";
import { COLORS } from "@/constants";

export default function ActiveWorkoutScreen() {
  return (
    <ScreenContainer edges={["top", "bottom"]} contentClassName="justify-between pb-6">
      <View>
        <View className="flex-row items-center justify-between py-2">
          <View>
            <Text className="text-xs font-bold uppercase tracking-widest text-accent">
              Active Session
            </Text>
            <Text className="text-xl font-extrabold text-txt-primary">
              Workout Tracker
            </Text>
          </View>
          <Pressable
            onPress={() => router.back()}
            className="h-10 w-10 items-center justify-center rounded-full border border-border bg-surface"
          >
            <Ionicons name="close" size={22} color={COLORS.textPrimary} />
          </Pressable>
        </View>

        <View className="mt-8 items-center rounded-card border border-border bg-surface px-6 py-12">
          <View className="mb-4 h-16 w-16 items-center justify-center rounded-2xl bg-accent/15">
            <Ionicons name="timer-outline" size={32} color={COLORS.accent} />
          </View>
          <Text className="text-lg font-bold text-txt-primary">
            Tracker Coming in Phase 5
          </Text>
          <Text className="mt-2 text-center text-sm leading-5 text-txt-secondary">
            Live set logging, weight &amp; rep inputs, rest timer, progress bar,
            and completion summary will live in this full-screen modal.
          </Text>
        </View>
      </View>

      <Pressable
        onPress={() => router.back()}
        className="h-14 items-center justify-center rounded-2xl border border-border-strong bg-surface-elevated active:opacity-80"
      >
        <Text className="text-sm font-bold text-txt-primary">Close Modal</Text>
      </Pressable>
    </ScreenContainer>
  );
}
