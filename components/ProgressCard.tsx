import React from "react";
import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants";

interface ProgressCardProps {
  label: string;
  value: string;
  subtitle?: string;
  icon: keyof typeof Ionicons.glyphMap;
  accentValue?: boolean;
}

export function ProgressCard({
  label,
  value,
  subtitle,
  icon,
  accentValue = false,
}: ProgressCardProps) {
  return (
    <View className="flex-1 rounded-card border border-border bg-surface p-4">
      <View className="flex-row items-center justify-between">
        <Text className="text-[11px] font-bold uppercase tracking-wider text-txt-muted">
          {label}
        </Text>
        <Ionicons name={icon} size={16} color={COLORS.accent} />
      </View>
      <Text
        className={`mt-2 text-2xl font-extrabold ${
          accentValue ? "text-accent" : "text-txt-primary"
        }`}
      >
        {value}
      </Text>
      {subtitle && (
        <Text className="mt-1 text-[11px] text-txt-secondary">{subtitle}</Text>
      )}
    </View>
  );
}
