import React from "react";
import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { ScreenContainer } from "@/components";
import { COLORS } from "@/constants";

export default function OnboardingScreen() {
  return (
    <ScreenContainer edges={["top", "bottom"]} contentClassName="justify-between pb-6">
      <View className="mt-10">
        <View className="mb-6 h-16 w-16 items-center justify-center rounded-2xl bg-accent/15 border border-accent/30">
          <Ionicons name="fitness" size={32} color={COLORS.accent} />
        </View>

        <Text className="text-xs font-bold uppercase tracking-widest text-accent">
          FitTrack Setup
        </Text>
        <Text className="mt-2 text-3xl font-extrabold text-txt-primary">
          Train smarter.{"\n"}Track every rep.
        </Text>
        <Text className="mt-3 text-base leading-6 text-txt-secondary">
          100% offline workout planner and strength tracker. Full onboarding form
          (profile, goals, experience, schedule) arrives in Phase 2.
        </Text>
      </View>

      <View className="gap-3">
        <Pressable
          onPress={() => router.replace("/(tabs)")}
          className="h-14 flex-row items-center justify-center rounded-2xl bg-accent active:opacity-90"
        >
          <Text className="mr-2 text-base font-extrabold text-background">
            Enter Dashboard
          </Text>
          <Ionicons name="arrow-forward" size={18} color={COLORS.textOnAccent} />
        </Pressable>
      </View>
    </ScreenContainer>
  );
}
