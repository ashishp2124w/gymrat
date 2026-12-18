import React from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants";
import type { WorkoutDay } from "@/types";

interface WeeklyCalendarProps {
  schedule: WorkoutDay[];
  todayName: WorkoutDay["dayOfWeek"];
  completedDayIds?: string[];
  onSelectDay?: (day: WorkoutDay) => void;
}

const SHORT_DAY: Record<WorkoutDay["dayOfWeek"], string> = {
  Monday: "MON",
  Tuesday: "TUE",
  Wednesday: "WED",
  Thursday: "THU",
  Friday: "FRI",
  Saturday: "SAT",
  Sunday: "SUN",
};

export function WeeklyCalendar({
  schedule,
  todayName,
  completedDayIds = [],
  onSelectDay,
}: WeeklyCalendarProps) {
  return (
    <View className="rounded-card border border-border bg-surface p-4">
      <View className="mb-3 flex-row items-center justify-between">
        <Text className="text-xs font-bold uppercase tracking-widest text-txt-muted">
          This Week
        </Text>
        <View className="flex-row items-center gap-3">
          <View className="flex-row items-center">
            <View className="mr-1.5 h-2 w-2 rounded-full bg-accent" />
            <Text className="text-[11px] text-txt-muted">Done</Text>
          </View>
          <View className="flex-row items-center">
            <View className="mr-1.5 h-2 w-2 rounded-full border border-accent" />
            <Text className="text-[11px] text-txt-muted">Today</Text>
          </View>
        </View>
      </View>

      <View className="flex-row justify-between gap-1.5">
        {schedule.map((day) => {
          const isToday = day.dayOfWeek === todayName;
          const isCompleted = completedDayIds.includes(day.id);

          return (
            <Pressable
              key={day.id}
              onPress={() => onSelectDay?.(day)}
              className={`flex-1 items-center rounded-xl border py-2.5 ${
                isToday
                  ? "border-accent bg-accent/15"
                  : isCompleted
                  ? "border-accent/40 bg-surface-elevated"
                  : "border-border bg-background"
              }`}
            >
              <Text
                className={`text-[10px] font-bold ${
                  isToday ? "text-accent" : "text-txt-muted"
                }`}
              >
                {SHORT_DAY[day.dayOfWeek]}
              </Text>

              <View className="mt-2 h-6 w-6 items-center justify-center rounded-full">
                {isCompleted ? (
                  <Ionicons
                    name="checkmark-circle"
                    size={18}
                    color={COLORS.accent}
                  />
                ) : day.isRestDay ? (
                  <Ionicons
                    name="moon-outline"
                    size={14}
                    color={COLORS.textMuted}
                  />
                ) : (
                  <Ionicons
                    name="barbell-outline"
                    size={14}
                    color={isToday ? COLORS.accent : COLORS.textSecondary}
                  />
                )}
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
