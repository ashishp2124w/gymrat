import React from "react";
import { Platform, Pressable, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { COLORS } from "@/constants";
import type { LoggedSet } from "@/types";

interface SetTrackerProps {
  sets: LoggedSet[];
  weightUnit: "kg" | "lbs";
  onUpdateSet: (setIndex: number, updates: Partial<LoggedSet>) => void;
  onToggleComplete: (setIndex: number) => void;
}

export function SetTracker({
  sets,
  weightUnit,
  onUpdateSet,
  onToggleComplete,
}: SetTrackerProps) {
  return (
    <View className="mt-3 gap-2">
      {/* Column Headers */}
      <View className="flex-row items-center px-2">
        <Text className="w-10 text-[10px] font-bold uppercase text-txt-muted">
          Set
        </Text>
        <Text className="flex-1 text-center text-[10px] font-bold uppercase text-txt-muted">
          Weight ({weightUnit})
        </Text>
        <Text className="flex-1 text-center text-[10px] font-bold uppercase text-txt-muted">
          Reps
        </Text>
        <Text className="w-12 text-right text-[10px] font-bold uppercase text-txt-muted">
          Done
        </Text>
      </View>

      {sets.map((s, idx) => (
        <View
          key={s.setNumber}
          className={`flex-row items-center rounded-xl border px-2 py-2 ${
            s.completed
              ? "border-accent/40 bg-accent/10"
              : "border-border bg-background"
          }`}
        >
          <View className="w-10 items-center">
            <Text
              className={`text-sm font-extrabold ${
                s.completed ? "text-accent" : "text-txt-secondary"
              }`}
            >
              {s.setNumber}
            </Text>
          </View>

          <View className="flex-1 px-1.5">
            <TextInput
              value={s.weightKg > 0 ? String(s.weightKg) : ""}
              onChangeText={(val) => {
                const parsed = Number(val.replace(/[^0-9.]/g, ""));
                onUpdateSet(idx, { weightKg: Number.isNaN(parsed) ? 0 : parsed });
              }}
              placeholder="0"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="decimal-pad"
              textAlignVertical="center"
              className="h-11 rounded-lg border border-border bg-surface px-2 py-0 text-center text-base font-bold text-txt-primary"
            />
          </View>

          <View className="flex-1 flex-row items-center px-1">
            <Pressable
              onPress={() =>
                onUpdateSet(idx, { reps: Math.max(0, s.reps - 1) })
              }
              className="h-11 w-8 items-center justify-center rounded-l-lg border border-r-0 border-border bg-surface-elevated"
            >
              <Text className="text-base font-bold text-txt-secondary">-</Text>
            </Pressable>
            <TextInput
              value={s.reps > 0 ? String(s.reps) : ""}
              onChangeText={(val) => {
                const parsed = Number(val.replace(/[^0-9]/g, ""));
                onUpdateSet(idx, { reps: Number.isNaN(parsed) ? 0 : parsed });
              }}
              placeholder="0"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="number-pad"
              textAlignVertical="center"
              className="h-11 flex-1 border-y border-border bg-surface px-1 py-0 text-center text-base font-bold text-txt-primary"
            />
            <Pressable
              onPress={() => onUpdateSet(idx, { reps: s.reps + 1 })}
              className="h-11 w-8 items-center justify-center rounded-r-lg border border-l-0 border-border bg-surface-elevated"
            >
              <Text className="text-base font-bold text-accent">+</Text>
            </Pressable>
          </View>

          <View className="w-12 items-end">
            <Pressable
              onPress={() => {
                if (Platform.OS !== "web") {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(
                    () => {}
                  );
                }
                onToggleComplete(idx);
              }}
              className={`h-9 w-9 items-center justify-center rounded-lg border ${
                s.completed
                  ? "border-accent bg-accent"
                  : "border-border-strong bg-surface-elevated"
              }`}
            >
              <Ionicons
                name="checkmark"
                size={18}
                color={s.completed ? COLORS.textOnAccent : COLORS.textMuted}
              />
            </Pressable>
          </View>
        </View>
      ))}
    </View>
  );
}
