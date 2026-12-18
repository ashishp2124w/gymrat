import React from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants";

interface RestTimerProps {
  remainingSeconds: number;
  totalSeconds: number;
  onAdjust: (deltaSeconds: number) => void;
  onSkip: () => void;
}

export function RestTimer({
  remainingSeconds,
  totalSeconds,
  onAdjust,
  onSkip,
}: RestTimerProps) {
  if (remainingSeconds <= 0) return null;

  const mins = Math.floor(remainingSeconds / 60);
  const secs = remainingSeconds % 60;
  const formatted = `${mins}:${secs.toString().padStart(2, "0")}`;
  const pct =
    totalSeconds > 0
      ? Math.min(100, Math.round((remainingSeconds / totalSeconds) * 100))
      : 0;

  return (
    <View className="mx-5 mb-3 rounded-card border border-accent/40 bg-surface-elevated p-4">
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Ionicons name="timer-outline" size={18} color={COLORS.accent} />
          <Text className="ml-2 text-xs font-bold uppercase tracking-wider text-accent">
            Rest Timer
          </Text>
        </View>
        <Text className="text-xl font-extrabold text-txt-primary">
          {formatted}
        </Text>
      </View>

      <View className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
        <View
          className="h-full rounded-full bg-accent"
          style={{ width: `${pct}%` }}
        />
      </View>

      <View className="mt-3 flex-row justify-end gap-2">
        <Pressable
          onPress={() => onAdjust(-15)}
          className="rounded-lg border border-border bg-surface px-3 py-1.5"
        >
          <Text className="text-xs font-bold text-txt-secondary">-15s</Text>
        </Pressable>
        <Pressable
          onPress={() => onAdjust(15)}
          className="rounded-lg border border-border bg-surface px-3 py-1.5"
        >
          <Text className="text-xs font-bold text-txt-secondary">+15s</Text>
        </Pressable>
        <Pressable
          onPress={onSkip}
          className="rounded-lg bg-accent px-3.5 py-1.5"
        >
          <Text className="text-xs font-extrabold text-background">Skip</Text>
        </Pressable>
      </View>
    </View>
  );
}
