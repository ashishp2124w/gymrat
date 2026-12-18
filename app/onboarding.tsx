import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { ScreenContainer } from "@/components";
import { COLORS } from "@/constants";
import { useUserStore } from "@/store";
import type {
  ExperienceLevel,
  FitnessGoal,
  Gender,
  WorkoutLocation,
} from "@/types";

const GOALS: { value: FitnessGoal; label: string; desc: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  {
    value: "muscle_building",
    label: "Muscle Building",
    desc: "Hypertrophy & lean mass",
    icon: "barbell-outline",
  },
  {
    value: "weight_loss",
    label: "Weight Loss",
    desc: "Fat loss & conditioning",
    icon: "flame-outline",
  },
  {
    value: "strength",
    label: "Strength",
    desc: "Heavy compounds & PRs",
    icon: "flash-outline",
  },
  {
    value: "general_fitness",
    label: "General Fitness",
    desc: "Energy, mobility & health",
    icon: "heart-outline",
  },
];

const EXPERIENCE_LEVELS: { value: ExperienceLevel; label: string; desc: string }[] = [
  { value: "beginner", label: "Beginner", desc: "0–6 months consistent" },
  { value: "intermediate", label: "Intermediate", desc: "6–24 months training" },
  { value: "advanced", label: "Advanced", desc: "2+ years structured" },
];

const LOCATIONS: { value: WorkoutLocation; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { value: "gym", label: "Gym", icon: "business-outline" },
  { value: "home", label: "Home", icon: "home-outline" },
  { value: "both", label: "Both", icon: "swap-horizontal-outline" },
];

const GENDERS: { value: Gender; label: string }[] = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
  { value: "prefer_not_to_say", label: "Skip" },
];

export default function OnboardingScreen() {
  const setProfile = useUserStore((state) => state.setProfile);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [error, setError] = useState<string | null>(null);

  // Step 1
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<Gender | undefined>(undefined);

  // Step 2
  const [heightCm, setHeightCm] = useState("");
  const [weightKg, setWeightKg] = useState("");

  // Step 3
  const [goal, setGoal] = useState<FitnessGoal>("muscle_building");
  const [experience, setExperience] = useState<ExperienceLevel>("intermediate");
  const [daysPerWeek, setDaysPerWeek] = useState<number>(5);
  const [location, setLocation] = useState<WorkoutLocation>("gym");

  const hapticTap = () => {
    if (Platform.OS !== "web") {
      Haptics.selectionAsync().catch(() => {});
    }
  };

  const handleNext = () => {
    setError(null);
    hapticTap();

    if (step === 1) {
      if (!name.trim()) {
        setError("Please enter your name.");
        return;
      }
      const parsedAge = Number(age);
      if (!age.trim() || Number.isNaN(parsedAge) || parsedAge < 13 || parsedAge > 100) {
        setError("Please enter a valid age between 13 and 100.");
        return;
      }
      setStep(2);
      return;
    }

    if (step === 2) {
      const parsedHeight = Number(heightCm);
      const parsedWeight = Number(weightKg);
      if (!heightCm.trim() || Number.isNaN(parsedHeight) || parsedHeight < 100 || parsedHeight > 250) {
        setError("Please enter a valid height in cm (100–250).");
        return;
      }
      if (!weightKg.trim() || Number.isNaN(parsedWeight) || parsedWeight < 30 || parsedWeight > 300) {
        setError("Please enter a valid weight in kg (30–300).");
        return;
      }
      setStep(3);
      return;
    }

    // Step 3: Save & enter app
    setProfile({
      name: name.trim(),
      age: Number(age),
      gender,
      heightCm: Number(heightCm),
      weightKg: Number(weightKg),
      goal,
      experience,
      daysPerWeek,
      location,
      onboardingCompleted: true,
      createdAt: new Date().toISOString(),
    });

    router.replace("/(tabs)");
  };

  return (
    <ScreenContainer edges={["top", "bottom"]} contentClassName="px-0 pt-0">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        {/* Top Progress Header */}
        <View className="px-5 pt-4 pb-3">
          <View className="flex-row items-center justify-between">
            {step > 1 ? (
              <Pressable
                onPress={() => {
                  setError(null);
                  setStep((prev) => (prev === 3 ? 2 : 1));
                }}
                className="h-10 w-10 items-center justify-center rounded-full border border-border bg-surface"
              >
                <Ionicons name="arrow-back" size={18} color={COLORS.textPrimary} />
              </Pressable>
            ) : (
              <View className="h-10 w-10 items-center justify-center rounded-full bg-accent/15">
                <Ionicons name="fitness" size={20} color={COLORS.accent} />
              </View>
            )}
            <Text className="text-xs font-bold uppercase tracking-widest text-txt-muted">
              Step {step} of 3
            </Text>
          </View>

          {/* Progress Bar */}
          <View className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
            <View
              className="h-full rounded-full bg-accent"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </View>
        </View>

        <ScrollView
          className="flex-1 px-5"
          contentContainerClassName="pb-8 pt-2"
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {step === 1 && (
            <View>
              <Text className="text-3xl font-extrabold text-txt-primary">
                Welcome to Fit<Text className="text-accent">Track</Text>
              </Text>
              <Text className="mt-2 text-sm leading-5 text-txt-secondary">
                Let&apos;s personalize your training plan. All data stays 100%
                private on your device.
              </Text>

              <View className="mt-7 gap-5">
                <View>
                  <Text className="mb-2 text-xs font-bold uppercase tracking-wider text-txt-secondary">
                    Your Name
                  </Text>
                  <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder="e.g. Alex"
                    placeholderTextColor={COLORS.textMuted}
                    autoCapitalize="words"
                    className="h-14 rounded-2xl border border-border bg-surface px-4 text-base text-txt-primary"
                  />
                </View>

                <View>
                  <Text className="mb-2 text-xs font-bold uppercase tracking-wider text-txt-secondary">
                    Age
                  </Text>
                  <TextInput
                    value={age}
                    onChangeText={setAge}
                    placeholder="e.g. 25"
                    placeholderTextColor={COLORS.textMuted}
                    keyboardType="number-pad"
                    maxLength={3}
                    className="h-14 rounded-2xl border border-border bg-surface px-4 text-base text-txt-primary"
                  />
                </View>

                <View>
                  <Text className="mb-2 text-xs font-bold uppercase tracking-wider text-txt-secondary">
                    Gender <Text className="text-txt-muted">(Optional)</Text>
                  </Text>
                  <View className="flex-row flex-wrap gap-2.5">
                    {GENDERS.map((g) => {
                      const active = gender === g.value;
                      return (
                        <Pressable
                          key={g.value}
                          onPress={() => {
                            hapticTap();
                            setGender(g.value);
                          }}
                          className={`rounded-xl border px-4 py-3 ${
                            active
                              ? "border-accent bg-accent/15"
                              : "border-border bg-surface"
                          }`}
                        >
                          <Text
                            className={`text-sm font-semibold ${
                              active ? "text-accent" : "text-txt-secondary"
                            }`}
                          >
                            {g.label}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              </View>
            </View>
          )}

          {step === 2 && (
            <View>
              <Text className="text-3xl font-extrabold text-txt-primary">
                Body Metrics
              </Text>
              <Text className="mt-2 text-sm leading-5 text-txt-secondary">
                Used to track your weight progression and tailor your baseline.
              </Text>

              <View className="mt-7 gap-5">
                <View>
                  <Text className="mb-2 text-xs font-bold uppercase tracking-wider text-txt-secondary">
                    Height (cm)
                  </Text>
                  <TextInput
                    value={heightCm}
                    onChangeText={setHeightCm}
                    placeholder="e.g. 178"
                    placeholderTextColor={COLORS.textMuted}
                    keyboardType="numeric"
                    maxLength={3}
                    className="h-14 rounded-2xl border border-border bg-surface px-4 text-base text-txt-primary"
                  />
                </View>

                <View>
                  <Text className="mb-2 text-xs font-bold uppercase tracking-wider text-txt-secondary">
                    Current Weight (kg)
                  </Text>
                  <TextInput
                    value={weightKg}
                    onChangeText={setWeightKg}
                    placeholder="e.g. 75"
                    placeholderTextColor={COLORS.textMuted}
                    keyboardType="decimal-pad"
                    maxLength={5}
                    className="h-14 rounded-2xl border border-border bg-surface px-4 text-base text-txt-primary"
                  />
                </View>
              </View>
            </View>
          )}

          {step === 3 && (
            <View className="gap-6">
              <View>
                <Text className="text-3xl font-extrabold text-txt-primary">
                  Training Profile
                </Text>
                <Text className="mt-1 text-sm text-txt-secondary">
                  Customize your split, experience, and schedule.
                </Text>
              </View>

              {/* Fitness Goal */}
              <View>
                <Text className="mb-2.5 text-xs font-bold uppercase tracking-wider text-txt-secondary">
                  Fitness Goal
                </Text>
                <View className="gap-2.5">
                  {GOALS.map((item) => {
                    const active = goal === item.value;
                    return (
                      <Pressable
                        key={item.value}
                        onPress={() => {
                          hapticTap();
                          setGoal(item.value);
                        }}
                        className={`flex-row items-center rounded-2xl border p-4 ${
                          active
                            ? "border-accent bg-accent/10"
                            : "border-border bg-surface"
                        }`}
                      >
                        <View
                          className={`mr-3.5 h-10 w-10 items-center justify-center rounded-xl ${
                            active ? "bg-accent" : "bg-surface-elevated"
                          }`}
                        >
                          <Ionicons
                            name={item.icon}
                            size={20}
                            color={active ? COLORS.textOnAccent : COLORS.accent}
                          />
                        </View>
                        <View className="flex-1">
                          <Text className="text-base font-bold text-txt-primary">
                            {item.label}
                          </Text>
                          <Text className="text-xs text-txt-secondary">
                            {item.desc}
                          </Text>
                        </View>
                        {active && (
                          <Ionicons
                            name="checkmark-circle"
                            size={22}
                            color={COLORS.accent}
                          />
                        )}
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              {/* Experience */}
              <View>
                <Text className="mb-2.5 text-xs font-bold uppercase tracking-wider text-txt-secondary">
                  Experience Level
                </Text>
                <View className="flex-row gap-2.5">
                  {EXPERIENCE_LEVELS.map((lvl) => {
                    const active = experience === lvl.value;
                    return (
                      <Pressable
                        key={lvl.value}
                        onPress={() => {
                          hapticTap();
                          setExperience(lvl.value);
                        }}
                        className={`flex-1 rounded-2xl border p-3 ${
                          active
                            ? "border-accent bg-accent/15"
                            : "border-border bg-surface"
                        }`}
                      >
                        <Text
                          className={`text-sm font-bold ${
                            active ? "text-accent" : "text-txt-primary"
                          }`}
                        >
                          {lvl.label}
                        </Text>
                        <Text className="mt-1 text-[11px] text-txt-muted">
                          {lvl.desc}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              {/* Days per week */}
              <View>
                <Text className="mb-2.5 text-xs font-bold uppercase tracking-wider text-txt-secondary">
                  Workout Days Per Week
                </Text>
                <View className="flex-row justify-between gap-2">
                  {[2, 3, 4, 5, 6, 7].map((day) => {
                    const active = daysPerWeek === day;
                    return (
                      <Pressable
                        key={day}
                        onPress={() => {
                          hapticTap();
                          setDaysPerWeek(day);
                        }}
                        className={`h-12 flex-1 items-center justify-center rounded-xl border ${
                          active
                            ? "border-accent bg-accent"
                            : "border-border bg-surface"
                        }`}
                      >
                        <Text
                          className={`text-base font-extrabold ${
                            active ? "text-background" : "text-txt-primary"
                          }`}
                        >
                          {day}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              {/* Location */}
              <View>
                <Text className="mb-2.5 text-xs font-bold uppercase tracking-wider text-txt-secondary">
                  Workout Location
                </Text>
                <View className="flex-row gap-2.5">
                  {LOCATIONS.map((loc) => {
                    const active = location === loc.value;
                    return (
                      <Pressable
                        key={loc.value}
                        onPress={() => {
                          hapticTap();
                          setLocation(loc.value);
                        }}
                        className={`flex-1 flex-row items-center justify-center rounded-2xl border py-3.5 ${
                          active
                            ? "border-accent bg-accent/15"
                            : "border-border bg-surface"
                        }`}
                      >
                        <Ionicons
                          name={loc.icon}
                          size={18}
                          color={active ? COLORS.accent : COLORS.textSecondary}
                        />
                        <Text
                          className={`ml-2 text-sm font-bold ${
                            active ? "text-accent" : "text-txt-primary"
                          }`}
                        >
                          {loc.label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            </View>
          )}

          {error && (
            <View className="mt-5 rounded-xl border border-status-danger/40 bg-status-danger/10 px-4 py-3">
              <Text className="text-sm font-medium text-status-danger">
                {error}
              </Text>
            </View>
          )}
        </ScrollView>

        {/* Bottom CTA */}
        <View className="border-t border-border bg-background px-5 py-4">
          <Pressable
            onPress={handleNext}
            className="h-14 flex-row items-center justify-center rounded-2xl bg-accent active:opacity-90"
          >
            <Text className="mr-2 text-base font-extrabold text-background">
              {step === 3 ? "Complete Setup" : "Continue"}
            </Text>
            <Ionicons
              name={step === 3 ? "checkmark" : "arrow-forward"}
              size={18}
              color={COLORS.textOnAccent}
            />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}
