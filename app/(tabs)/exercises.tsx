import React from "react";
import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ScreenContainer } from "@/components";
import { COLORS } from "@/constants";

export default function ExercisesScreen() {
  return (
    <ScreenContainer scrollable>
      <Text className="pt-2 text-2xl font-extrabold text-txt-primary">
        Exercise Library
      </Text>
      <Text className="mt-1 text-sm text-txt-secondary">
        50+ offline exercises with form cues, mistakes &amp; alternatives.
      </Text>

      <View className="mt-6 items-center justify-center rounded-card border border-border bg-surface px-6 py-12">
        <View className="mb-4 h-14 w-14 items-center justify-center rounded-2xl bg-accent/15">
          <Ionicons name="barbell-outline" size={28} color={COLORS.accent} />
        </View>
        <Text className="text-base font-bold text-txt-primary">
          Exercise Database Coming in Phase 4
        </Text>
        <Text className="mt-2 text-center text-sm leading-5 text-txt-muted">
          Search, muscle group filters, and detailed exercise sheets will live
          here.
        </Text>
      </View>
    </ScreenContainer>
  );
}
