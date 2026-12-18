import React from "react";
import { ActivityIndicator, View } from "react-native";
import { Redirect } from "expo-router";
import { COLORS } from "@/constants";
import { useUserStore } from "@/store";

export default function Index() {
  const hasHydrated = useUserStore((state) => state._hasHydrated);
  const onboardingCompleted = useUserStore(
    (state) => state.profile?.onboardingCompleted ?? false
  );

  if (!hasHydrated) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color={COLORS.accent} />
      </View>
    );
  }

  if (!onboardingCompleted) {
    return <Redirect href="/onboarding" />;
  }

  return <Redirect href="/(tabs)" />;
}
