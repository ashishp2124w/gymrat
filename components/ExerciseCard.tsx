import React from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants";
import type { Exercise } from "@/types";

interface ExerciseCardProps {
  exercise: Exercise;
  onPress?: () => void;
}

const formatLabel = (val: string) =>
  val.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());

export function ExerciseCard({ exercise, onPress }: ExerciseCardProps) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center rounded-card border border-border bg-surface p-4 active:opacity-85"
    >
      <View className="mr-3.5 h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 border border-accent/20">
        <Ionicons name="barbell-outline" size={22} color={COLORS.accent} />
      </View>

      <View className="flex-1 pr-2">
        <Text className="text-base font-bold text-txt-primary" numberOfLines={1}>
          {exercise.name}
        </Text>
        <View className="mt-1 flex-row flex-wrap items-center gap-2">
          <Text className="text-xs font-semibold text-accent">
            {formatLabel(exercise.muscleGroup)}
          </Text>
          <Text className="text-xs text-txt-muted">•</Text>
          <Text className="text-xs text-txt-secondary">
            {formatLabel(exercise.equipment)}
          </Text>
          <Text className="text-xs text-txt-muted">•</Text>
          <Text className="text-xs text-txt-muted">
            {formatLabel(exercise.difficulty)}
          </Text>
        </View>
      </View>

      <View className="items-end">
        <Text className="text-xs font-extrabold text-txt-primary">
          {exercise.defaultSets} × {exercise.defaultReps}
        </Text>
        <Ionicons
          name="chevron-forward"
          size={16}
          color={COLORS.textMuted}
          style={{ marginTop: 4 }}
        />
      </View>
    </Pressable>
  );
}
