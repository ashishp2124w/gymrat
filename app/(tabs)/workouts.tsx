import React from "react";
import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { ScreenContainer } from "@/components";
import { COLORS } from "@/constants";
import { WORKOUT_PLANS } from "@/data";
import { getActivePlan, useWorkoutStore } from "@/store";

export default function WorkoutsScreen() {
  const selectedPlanId = useWorkoutStore((state) => state.selectedPlanId);
  const selectPlan = useWorkoutStore((state) => state.selectPlan);

  const activePlan = getActivePlan(selectedPlanId);

  return (
    <ScreenContainer scrollable>
      <Text className="pt-2 text-2xl font-extrabold text-txt-primary">
        Workout Plans
      </Text>
      <Text className="mt-1 text-sm text-txt-secondary">
        Select your weekly training split.
      </Text>

      {/* Plans Selector */}
      <View className="mt-5 gap-3">
        {WORKOUT_PLANS.map((plan) => {
          const isSelected = plan.id === activePlan.id;
          return (
            <Pressable
              key={plan.id}
              onPress={() => selectPlan(plan.id)}
              className={`rounded-card border p-4 ${
                isSelected
                  ? "border-accent bg-accent/10"
                  : "border-border bg-surface"
              }`}
            >
              <View className="flex-row items-center justify-between">
                <View className="flex-1 pr-3">
                  <View className="flex-row items-center gap-2">
                    <Text className="text-base font-extrabold text-txt-primary">
                      {plan.name}
                    </Text>
                    {plan.id === "five-day-muscle" && (
                      <View className="rounded-full bg-surface-elevated px-2 py-0.5">
                        <Text className="text-[10px] font-bold uppercase text-accent">
                          Default
                        </Text>
                      </View>
                    )}
                  </View>
                  <Text className="mt-1 text-xs leading-4 text-txt-secondary">
                    {plan.description}
                  </Text>
                </View>

                <View className="items-end">
                  {isSelected ? (
                    <Ionicons
                      name="checkmark-circle"
                      size={24}
                      color={COLORS.accent}
                    />
                  ) : (
                    <View className="h-6 w-6 rounded-full border border-border-strong" />
                  )}
                  <Text className="mt-1 text-[11px] font-semibold text-txt-muted">
                    {plan.daysPerWeek}d / wk
                  </Text>
                </View>
              </View>
            </Pressable>
          );
        })}
      </View>

      {/* Weekly Schedule for Selected Plan */}
      <Text className="mb-3 mt-7 text-xs font-bold uppercase tracking-widest text-txt-muted">
        {activePlan.name} · Weekly Schedule
      </Text>
      <View className="gap-2.5">
        {activePlan.schedule.map((day) => (
          <Pressable
            key={day.id}
            onPress={() =>
              router.push({
                pathname: "/workout/[dayId]",
                params: { dayId: day.id },
              })
            }
            className="flex-row items-center justify-between rounded-2xl border border-border bg-surface px-4 py-3.5 active:opacity-85"
          >
            <View className="flex-row items-center flex-1">
              <View
                className={`mr-3.5 h-10 w-10 items-center justify-center rounded-xl ${
                  day.isRestDay ? "bg-surface-elevated" : "bg-accent/15"
                }`}
              >
                <Ionicons
                  name={day.isRestDay ? "moon-outline" : "barbell-outline"}
                  size={18}
                  color={day.isRestDay ? COLORS.textMuted : COLORS.accent}
                />
              </View>
              <View className="flex-1">
                <Text className="text-xs font-bold uppercase tracking-wider text-txt-muted">
                  {day.dayOfWeek}
                </Text>
                <Text className="mt-0.5 text-base font-bold text-txt-primary">
                  {day.title}
                </Text>
              </View>
            </View>

            <View className="flex-row items-center">
              {!day.isRestDay && (
                <Text className="mr-2 text-xs font-semibold text-txt-secondary">
                  {day.exercises.length} ex · {day.estimatedMinutes}m
                </Text>
              )}
              <Ionicons
                name="chevron-forward"
                size={18}
                color={COLORS.textMuted}
              />
            </View>
          </Pressable>
        ))}
      </View>
    </ScreenContainer>
  );
}
