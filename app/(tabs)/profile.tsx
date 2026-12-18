import React, { useState } from "react";
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { ScreenContainer } from "@/components";
import { COLORS, TRANSLATIONS } from "@/constants";
import {
  cancelAllWorkoutReminders,
  scheduleDailyWorkoutReminder,
} from "@/services";
import { useUserStore, useWorkoutStore } from "@/store";
import type {
  ExperienceLevel,
  FitnessGoal,
  WorkoutLocation,
} from "@/types";

const GOAL_LABELS: Record<FitnessGoal, string> = {
  muscle_building: "Muscle Building",
  weight_loss: "Weight Loss",
  strength: "Strength",
  general_fitness: "General Fitness",
};

const EXPERIENCE_LABELS: Record<ExperienceLevel, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

const LOCATION_LABELS: Record<WorkoutLocation, string> = {
  gym: "Gym",
  home: "Home",
  both: "Both",
};

export default function ProfileScreen() {
  const profile = useUserStore((state) => state.profile);
  const preferences = useUserStore((state) => state.preferences);
  const t = TRANSLATIONS[preferences.language ?? "en"];
  const updateProfile = useUserStore((state) => state.updateProfile);
  const updatePreferences = useUserStore((state) => state.updatePreferences);
  const resetAllData = useUserStore((state) => state.resetAllData);

  const [editVisible, setEditVisible] = useState(false);
  const [editName, setEditName] = useState(profile?.name ?? "");
  const [editWeight, setEditWeight] = useState(
    profile?.weightKg ? String(profile.weightKg) : ""
  );
  const [editGoal, setEditGoal] = useState<FitnessGoal>(
    profile?.goal ?? "muscle_building"
  );
  const [editExperience, setEditExperience] = useState<ExperienceLevel>(
    profile?.experience ?? "intermediate"
  );
  const [editDays, setEditDays] = useState<number>(profile?.daysPerWeek ?? 5);
  const [editLocation, setEditLocation] = useState<WorkoutLocation>(
    profile?.location ?? "gym"
  );

  const openEditModal = () => {
    setEditName(profile?.name ?? "");
    setEditWeight(profile?.weightKg ? String(profile.weightKg) : "");
    setEditGoal(profile?.goal ?? "muscle_building");
    setEditExperience(profile?.experience ?? "intermediate");
    setEditDays(profile?.daysPerWeek ?? 5);
    setEditLocation(profile?.location ?? "gym");
    setEditVisible(true);
  };

  const handleSaveEdit = () => {
    const parsedWeight = Number(editWeight);
    if (!editName.trim() || Number.isNaN(parsedWeight) || parsedWeight < 30 || parsedWeight > 300) {
      Alert.alert("Invalid Input", "Please enter a valid name and weight (30–300 kg).");
      return;
    }

    updateProfile({
      name: editName.trim(),
      weightKg: parsedWeight,
      goal: editGoal,
      experience: editExperience,
      daysPerWeek: editDays,
      location: editLocation,
    });
    setEditVisible(false);
  };

  const handleResetData = () => {
    Alert.alert(
      "Reset All Local Data?",
      "This will permanently delete your profile, workout history, and preferences from this device.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            await cancelAllWorkoutReminders();
            useWorkoutStore.getState().clearWorkouts();
            await resetAllData();
            router.replace("/onboarding");
          },
        },
      ]
    );
  };

  const bmi =
    profile && profile.heightCm > 0
      ? (profile.weightKg / Math.pow(profile.heightCm / 100, 2)).toFixed(1)
      : "--";

  return (
    <ScreenContainer scrollable>
      {/* Header */}
      <View className="flex-row items-center justify-between pt-2">
        <View>
          <Text className="text-2xl font-extrabold text-txt-primary">
            Profile &amp; Settings
          </Text>
          <Text className="mt-0.5 text-xs text-txt-muted">
            Stored locally on your device
          </Text>
        </View>
        <Pressable
          onPress={openEditModal}
          className="flex-row items-center rounded-xl border border-border-strong bg-surface-elevated px-3.5 py-2 active:opacity-80"
        >
          <Ionicons name="create-outline" size={16} color={COLORS.accent} />
          <Text className="ml-1.5 text-xs font-bold text-accent">Edit</Text>
        </Pressable>
      </View>

      {/* User Card */}
      <View className="mt-5 rounded-card border border-border bg-surface p-5">
        <View className="flex-row items-center">
          <View className="mr-4 h-16 w-16 items-center justify-center rounded-2xl bg-accent/15 border border-accent/30">
            <Text className="text-2xl font-extrabold text-accent">
              {profile?.name ? profile.name.charAt(0).toUpperCase() : "F"}
            </Text>
          </View>
          <View className="flex-1">
            <Text className="text-xl font-extrabold text-txt-primary">
              {profile?.name ?? "Athlete"}
            </Text>
            <Text className="mt-0.5 text-sm text-txt-secondary">
              {profile ? GOAL_LABELS[profile.goal] : "Goal not set"} ·{" "}
              {profile ? EXPERIENCE_LABELS[profile.experience] : "--"}
            </Text>
          </View>
        </View>

        {/* Body Stats Row */}
        <View className="mt-5 flex-row border-t border-border pt-4">
          <View className="flex-1 items-center">
            <Text className="text-lg font-extrabold text-txt-primary">
              {profile?.age ?? "--"}
            </Text>
            <Text className="text-[11px] font-medium text-txt-muted">Age</Text>
          </View>
          <View className="h-9 w-[1px] bg-border" />
          <View className="flex-1 items-center">
            <Text className="text-lg font-extrabold text-txt-primary">
              {profile?.heightCm ?? "--"} <Text className="text-xs font-normal">cm</Text>
            </Text>
            <Text className="text-[11px] font-medium text-txt-muted">Height</Text>
          </View>
          <View className="h-9 w-[1px] bg-border" />
          <View className="flex-1 items-center">
            <Text className="text-lg font-extrabold text-accent">
              {profile?.weightKg ?? "--"} <Text className="text-xs font-normal">kg</Text>
            </Text>
            <Text className="text-[11px] font-medium text-txt-muted">Weight</Text>
          </View>
          <View className="h-9 w-[1px] bg-border" />
          <View className="flex-1 items-center">
            <Text className="text-lg font-extrabold text-txt-primary">{bmi}</Text>
            <Text className="text-[11px] font-medium text-txt-muted">BMI</Text>
          </View>
        </View>
      </View>

      {/* Workout Preferences */}
      <Text className="mb-2.5 mt-6 text-xs font-bold uppercase tracking-widest text-txt-muted">
        Workout Preferences
      </Text>
      <View className="rounded-card border border-border bg-surface">
        <View className="flex-row items-center justify-between border-b border-border px-4 py-3.5">
          <View className="flex-row items-center">
            <Ionicons name="calendar-outline" size={18} color={COLORS.accent} />
            <Text className="ml-3 text-sm font-semibold text-txt-primary">
              Training Days / Week
            </Text>
          </View>
          <Text className="text-sm font-bold text-accent">
            {profile?.daysPerWeek ?? 5} days
          </Text>
        </View>

        <View className="flex-row items-center justify-between border-b border-border px-4 py-3.5">
          <View className="flex-row items-center">
            <Ionicons name="location-outline" size={18} color={COLORS.accent} />
            <Text className="ml-3 text-sm font-semibold text-txt-primary">
              Workout Location
            </Text>
          </View>
          <Text className="text-sm font-bold text-txt-secondary">
            {profile ? LOCATION_LABELS[profile.location] : "Gym"}
          </Text>
        </View>

        <View className="flex-row items-center justify-between border-b border-border px-4 py-3">
          <View className="flex-row items-center">
            <Ionicons name="scale-outline" size={18} color={COLORS.accent} />
            <Text className="ml-3 text-sm font-semibold text-txt-primary">
              Weight Unit
            </Text>
          </View>
          <View className="flex-row rounded-xl bg-surface-elevated p-1">
            {(["kg", "lbs"] as const).map((unit) => {
              const active = preferences.weightUnit === unit;
              return (
                <Pressable
                  key={unit}
                  onPress={() => updatePreferences({ weightUnit: unit })}
                  className={`rounded-lg px-3 py-1 ${active ? "bg-accent" : "bg-transparent"
                    }`}
                >
                  <Text
                    className={`text-xs font-extrabold uppercase ${active ? "text-background" : "text-txt-secondary"
                      }`}
                  >
                    {unit}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View className="flex-row items-center justify-between px-4 py-3">
          <View className="flex-row items-center">
            <Ionicons name="volume-high-outline" size={18} color={COLORS.accent} />
            <Text className="ml-3 text-sm font-semibold text-txt-primary">
              Rest Timer Sound
            </Text>
          </View>
          <Switch
            value={preferences.restTimerSound}
            onValueChange={(val) => updatePreferences({ restTimerSound: val })}
            trackColor={{ false: COLORS.surfaceMuted, true: COLORS.accentDark }}
            thumbColor={
              preferences.restTimerSound ? COLORS.accent : COLORS.textSecondary
            }
          />
        </View>
      </View>

      {/* Notifications & Theme */}
      <Text className="mb-2.5 mt-6 text-xs font-bold uppercase tracking-widest text-txt-muted">
        {t.appSettings}
      </Text>
      <View className="rounded-card border border-border bg-surface">
        <View className="flex-row items-center justify-between border-b border-border px-4 py-3">
          <View className="flex-row items-center">
            <Ionicons name="language-outline" size={18} color={COLORS.accent} />
            <Text className="ml-3 text-sm font-semibold text-txt-primary">
              {t.language}
            </Text>
          </View>
          <View className="flex-row rounded-xl bg-surface-elevated p-1">
            {(
              [
                { code: "en", label: "English" },
                { code: "hi-Latn", label: "Roman Hindi" },
              ] as const
            ).map((lang) => {
              const active = (preferences.language ?? "en") === lang.code;
              return (
                <Pressable
                  key={lang.code}
                  onPress={() => updatePreferences({ language: lang.code })}
                  className={`rounded-lg px-2.5 py-1 ${
                    active ? "bg-accent" : "bg-transparent"
                  }`}
                >
                  <Text
                    className={`text-xs font-extrabold ${
                      active ? "text-background" : "text-txt-secondary"
                    }`}
                  >
                    {lang.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View className="flex-row items-center justify-between border-b border-border px-4 py-3">
          <View className="flex-row items-center">
            <Ionicons name="notifications-outline" size={18} color={COLORS.accent} />
            <Text className="ml-3 text-sm font-semibold text-txt-primary">
              Workout Reminders
            </Text>
          </View>
          <Switch
            value={preferences.notificationsEnabled}
            onValueChange={async (val) => {
              updatePreferences({ notificationsEnabled: val });
              if (val) {
                await scheduleDailyWorkoutReminder(18, 0);
              } else {
                await cancelAllWorkoutReminders();
              }
            }}
            trackColor={{ false: COLORS.surfaceMuted, true: COLORS.accentDark }}
            thumbColor={
              preferences.notificationsEnabled
                ? COLORS.accent
                : COLORS.textSecondary
            }
          />
        </View>

        <View className="flex-row items-center justify-between px-4 py-3.5">
          <View className="flex-row items-center">
            <Ionicons name="moon-outline" size={18} color={COLORS.accent} />
            <Text className="ml-3 text-sm font-semibold text-txt-primary">
              Theme
            </Text>
          </View>
          <View className="rounded-full bg-accent/15 px-3 py-1">
            <Text className="text-xs font-bold text-accent">Dark · Neon</Text>
          </View>
        </View>
      </View>

      {/* Danger Zone */}
      <Pressable
        onPress={handleResetData}
        className="mt-6 flex-row items-center justify-center rounded-2xl border border-status-danger/40 bg-status-danger/10 py-4 active:opacity-80"
      >
        <Ionicons name="trash-outline" size={18} color={COLORS.danger} />
        <Text className="ml-2 text-sm font-bold text-status-danger">
          Reset all Data
        </Text>
      </Pressable>

      {/* Edit Profile Modal */}
      <Modal
        visible={editVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setEditVisible(false)}
      >
        <View className="flex-1 justify-end bg-black/75">
          <View className="max-h-[85%] rounded-t-3xl border-t border-border bg-surface p-5">
            <View className="mb-4 flex-row items-center justify-between">
              <Text className="text-xl font-extrabold text-txt-primary">
                Edit Profile
              </Text>
              <Pressable
                onPress={() => setEditVisible(false)}
                className="h-9 w-9 items-center justify-center rounded-full bg-surface-elevated"
              >
                <Ionicons name="close" size={20} color={COLORS.textPrimary} />
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text className="mb-1.5 text-xs font-bold uppercase text-txt-muted">
                Name
              </Text>
              <TextInput
                value={editName}
                onChangeText={setEditName}
                className="mb-4 h-12 rounded-xl border border-border bg-background px-4 text-base text-txt-primary"
              />

              <Text className="mb-1.5 text-xs font-bold uppercase text-txt-muted">
                Weight (kg)
              </Text>
              <TextInput
                value={editWeight}
                onChangeText={setEditWeight}
                keyboardType="decimal-pad"
                className="mb-4 h-12 rounded-xl border border-border bg-background px-4 text-base text-txt-primary"
              />

              <Text className="mb-2 text-xs font-bold uppercase text-txt-muted">
                Fitness Goal
              </Text>
              <View className="mb-4 flex-row flex-wrap gap-2">
                {(Object.keys(GOAL_LABELS) as FitnessGoal[]).map((g) => (
                  <Pressable
                    key={g}
                    onPress={() => setEditGoal(g)}
                    className={`rounded-xl border px-3.5 py-2 ${editGoal === g
                      ? "border-accent bg-accent/15"
                      : "border-border bg-background"
                      }`}
                  >
                    <Text
                      className={`text-xs font-bold ${editGoal === g ? "text-accent" : "text-txt-secondary"
                        }`}
                    >
                      {GOAL_LABELS[g]}
                    </Text>
                  </Pressable>
                ))}
              </View>

              <Text className="mb-2 text-xs font-bold uppercase text-txt-muted">
                Experience
              </Text>
              <View className="mb-4 flex-row gap-2">
                {(Object.keys(EXPERIENCE_LABELS) as ExperienceLevel[]).map((lvl) => (
                  <Pressable
                    key={lvl}
                    onPress={() => setEditExperience(lvl)}
                    className={`flex-1 items-center rounded-xl border py-2.5 ${editExperience === lvl
                      ? "border-accent bg-accent/15"
                      : "border-border bg-background"
                      }`}
                  >
                    <Text
                      className={`text-xs font-bold ${editExperience === lvl ? "text-accent" : "text-txt-secondary"
                        }`}
                    >
                      {EXPERIENCE_LABELS[lvl]}
                    </Text>
                  </Pressable>
                ))}
              </View>

              <Text className="mb-2 text-xs font-bold uppercase text-txt-muted">
                Days / Week
              </Text>
              <View className="mb-4 flex-row gap-2">
                {[2, 3, 4, 5, 6, 7].map((d) => (
                  <Pressable
                    key={d}
                    onPress={() => setEditDays(d)}
                    className={`h-10 flex-1 items-center justify-center rounded-xl border ${editDays === d
                      ? "border-accent bg-accent"
                      : "border-border bg-background"
                      }`}
                  >
                    <Text
                      className={`text-sm font-extrabold ${editDays === d ? "text-background" : "text-txt-primary"
                        }`}
                    >
                      {d}
                    </Text>
                  </Pressable>
                ))}
              </View>

              <Text className="mb-2 text-xs font-bold uppercase text-txt-muted">
                Location
              </Text>
              <View className="mb-6 flex-row gap-2">
                {(Object.keys(LOCATION_LABELS) as WorkoutLocation[]).map((loc) => (
                  <Pressable
                    key={loc}
                    onPress={() => setEditLocation(loc)}
                    className={`flex-1 items-center rounded-xl border py-2.5 ${editLocation === loc
                      ? "border-accent bg-accent/15"
                      : "border-border bg-background"
                      }`}
                  >
                    <Text
                      className={`text-xs font-bold ${editLocation === loc ? "text-accent" : "text-txt-secondary"
                        }`}
                    >
                      {LOCATION_LABELS[loc]}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </ScrollView>

            <Pressable
              onPress={handleSaveEdit}
              className="h-13 items-center justify-center rounded-2xl bg-accent py-3.5"
            >
              <Text className="text-base font-extrabold text-background">
                Save Changes
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}
