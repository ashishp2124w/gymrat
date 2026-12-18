import React from "react";
import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { ScreenContainer } from "@/components";
import { COLORS } from "@/constants";

export default function HomeScreen() {
  return (
    <ScreenContainer scrollable>
      {/* Header */}
      <View className="flex-row items-center justify-between pt-2">
        <View>
          <Text className="text-xs font-semibold uppercase tracking-widest text-txt-muted">
            Phase 1 · Shell Active
          </Text>
          <Text className="mt-1 text-3xl font-extrabold text-txt-primary">
            Fit<Text className="text-accent">Track</Text>
          </Text>
        </View>
        <Pressable
          onPress={() => router.push("/(tabs)/profile")}
          className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface-elevated"
        >
          <Ionicons name="person-outline" size={20} color={COLORS.accent} />
        </Pressable>
      </View>

      {/* Hero preview card */}
      <View className="mt-6 rounded-card border border-border bg-surface p-5">
        <View className="flex-row items-center justify-between">
          <View className="rounded-full bg-accent/15 px-3 py-1">
            <Text className="text-[11px] font-bold uppercase tracking-wider text-accent">
              Today&apos;s Preview
            </Text>
          </View>
          <Text className="text-xs font-medium text-txt-secondary">55 min</Text>
        </View>

        <Text className="mt-4 text-2xl font-bold text-txt-primary">
          Push Day · Hypertrophy
        </Text>
        <Text className="mt-1 text-sm text-txt-secondary">
          Chest · Shoulders · Triceps · 6 exercises
        </Text>

        <View className="mt-5 flex-row gap-3">
          <Pressable
            onPress={() => router.push("/workout/active")}
            className="flex-1 h-12 flex-row items-center justify-center rounded-xl bg-accent active:opacity-90"
          >
            <Ionicons name="play" size={16} color={COLORS.textOnAccent} />
            <Text className="ml-2 text-sm font-extrabold text-background">
              Start Workout
            </Text>
          </Pressable>
          <Pressable
            onPress={() =>
              router.push({
                pathname: "/workout/[dayId]",
                params: { dayId: "monday-push" },
              })
            }
            className="h-12 items-center justify-center rounded-xl border border-border-strong bg-surface-elevated px-4 active:opacity-80"
          >
            <Text className="text-sm font-semibold text-txt-primary">Details</Text>
          </Pressable>
        </View>
      </View>

      {/* Theme swatch verification */}
      <Text className="mb-3 mt-7 text-xs font-bold uppercase tracking-widest text-txt-muted">
        Design System Verified
      </Text>
      <View className="flex-row flex-wrap gap-3">
        {[
          { label: "Background", hex: COLORS.background, swatch: "bg-background" },
          { label: "Surface", hex: COLORS.surface, swatch: "bg-surface" },
          { label: "Elevated", hex: COLORS.surfaceElevated, swatch: "bg-surface-elevated" },
          { label: "Neon Accent", hex: COLORS.accent, swatch: "bg-accent" },
        ].map((token) => (
          <View
            key={token.label}
            className="w-[48%] flex-row items-center rounded-tile border border-border bg-surface p-3"
          >
            <View
              className={`mr-3 h-9 w-9 rounded-lg border border-border-strong ${token.swatch}`}
            />
            <View>
              <Text className="text-xs font-semibold text-txt-primary">
                {token.label}
              </Text>
              <Text className="text-[11px] text-txt-muted">{token.hex}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Navigation check card */}
      <Pressable
        onPress={() => router.push("/onboarding")}
        className="mt-6 flex-row items-center justify-between rounded-card border border-border bg-surface p-4 active:opacity-85"
      >
        <View className="flex-row items-center">
          <View className="mr-3 h-10 w-10 items-center justify-center rounded-xl bg-surface-elevated">
            <Ionicons name="sparkles-outline" size={20} color={COLORS.accent} />
          </View>
          <View>
            <Text className="text-sm font-semibold text-txt-primary">
              Preview Onboarding Route
            </Text>
            <Text className="text-xs text-txt-muted">
              Verify Stack modal navigation (/onboarding)
            </Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
      </Pressable>
    </ScreenContainer>
  );
}
