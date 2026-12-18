import React from "react";
import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ScreenContainer } from "@/components";
import { COLORS } from "@/constants";

export default function WorkoutsScreen() {
  return (
    <ScreenContainer scrollable>
      <Text className="pt-2 text-2xl font-extrabold text-txt-primary">
        Workout Plans
      </Text>
      <Text className="mt-1 text-sm text-txt-secondary">
        Push Pull Legs, Bro Split, Upper/Lower, Full Body &amp; Beginner splits.
      </Text>

      <View className="mt-6 items-center justify-center rounded-card border border-border bg-surface px-6 py-12">
        <View className="mb-4 h-14 w-14 items-center justify-center rounded-2xl bg-accent/15">
          <Ionicons name="calendar-outline" size={28} color={COLORS.accent} />
        </View>
        <Text className="text-base font-bold text-txt-primary">
          Scheduled Splits Coming in Phase 3
        </Text>
        <Text className="mt-2 text-center text-sm leading-5 text-txt-muted">
          The default 5-day muscle-building split and weekly calendar will live
          here.
        </Text>
      </View>
    </ScreenContainer>
  );
}
