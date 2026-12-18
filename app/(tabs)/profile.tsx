import React from "react";
import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { ScreenContainer } from "@/components";
import { COLORS } from "@/constants";

export default function ProfileScreen() {
  return (
    <ScreenContainer scrollable>
      <Text className="pt-2 text-2xl font-extrabold text-txt-primary">
        Profile &amp; Settings
      </Text>
      <Text className="mt-1 text-sm text-txt-secondary">
        Manage goals, preferences, notifications, and local data.
      </Text>

      <View className="mt-6 rounded-card border border-border bg-surface p-5">
        <View className="flex-row items-center">
          <View className="mr-4 h-14 w-14 items-center justify-center rounded-full bg-surface-elevated border border-border-strong">
            <Ionicons name="person" size={26} color={COLORS.accent} />
          </View>
          <View>
            <Text className="text-lg font-bold text-txt-primary">
              Athlete (Local)
            </Text>
            <Text className="text-xs text-txt-muted">
              Profile setup arrives in Phase 2
            </Text>
          </View>
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/onboarding")}
        className="mt-4 flex-row items-center justify-between rounded-card border border-border bg-surface p-4 active:opacity-85"
      >
        <Text className="text-sm font-semibold text-txt-primary">
          Open Onboarding Screen
        </Text>
        <Ionicons name="chevron-forward" size={18} color={COLORS.accent} />
      </Pressable>
    </ScreenContainer>
  );
}
