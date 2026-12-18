import React, { useMemo, useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ExerciseCard, ScreenContainer } from "@/components";
import { COLORS } from "@/constants";
import { EXERCISE_MUSCLE_TARGETS, EXERCISES } from "@/data";
import type { EquipmentType, Exercise, ExperienceLevel, MuscleGroup } from "@/types";

const MUSCLE_CATEGORIES: { value: MuscleGroup | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "chest", label: "Chest" },
  { value: "back", label: "Back" },
  { value: "shoulders", label: "Shoulders" },
  { value: "biceps", label: "Biceps" },
  { value: "triceps", label: "Triceps" },
  { value: "legs", label: "Legs" },
  { value: "glutes", label: "Glutes" },
  { value: "core", label: "Core" },
  { value: "cardio", label: "Cardio" },
  { value: "full_body", label: "Full Body" },
];

const DIFFICULTIES: { value: ExperienceLevel | "all"; label: string }[] = [
  { value: "all", label: "Any Level" },
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

const EQUIPMENTS: { value: EquipmentType | "all"; label: string }[] = [
  { value: "all", label: "Any Gear" },
  { value: "barbell", label: "Barbell" },
  { value: "dumbbell", label: "Dumbbell" },
  { value: "cable", label: "Cable" },
  { value: "machine", label: "Machine" },
  { value: "bodyweight", label: "Bodyweight" },
  { value: "kettlebell", label: "Kettlebell" },
];

const formatLabel = (val: string) =>
  val.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());

export default function ExercisesScreen() {
  const [search, setSearch] = useState("");
  const [muscleFilter, setMuscleFilter] = useState<MuscleGroup | "all">("all");
  const [difficultyFilter, setDifficultyFilter] = useState<ExperienceLevel | "all">("all");
  const [equipmentFilter, setEquipmentFilter] = useState<EquipmentType | "all">("all");
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return EXERCISES.filter((ex) => {
      if (muscleFilter !== "all" && ex.muscleGroup !== muscleFilter) return false;
      if (difficultyFilter !== "all" && ex.difficulty !== difficultyFilter) return false;
      if (equipmentFilter !== "all" && ex.equipment !== equipmentFilter) return false;
      if (
        q &&
        !ex.name.toLowerCase().includes(q) &&
        !ex.muscleGroup.toLowerCase().includes(q) &&
        !ex.equipment.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [search, muscleFilter, difficultyFilter, equipmentFilter]);

  return (
    <ScreenContainer contentClassName="px-0 pt-0">
      <View className="px-5 pt-3">
        <View className="flex-row items-baseline justify-between">
          <Text className="text-2xl font-extrabold text-txt-primary">
            Exercise Library
          </Text>
          <Text className="text-xs font-bold text-accent">
            {filtered.length} / {EXERCISES.length}
          </Text>
        </View>

        {/* Search Input */}
        <View className="mt-3 flex-row items-center rounded-2xl border border-border bg-surface px-3.5 h-12">
          <Ionicons name="search" size={18} color={COLORS.textMuted} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search exercises, muscles, equipment..."
            placeholderTextColor={COLORS.textMuted}
            className="ml-2.5 flex-1 text-sm text-txt-primary"
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
            </Pressable>
          )}
        </View>

        {/* Muscle Category Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mt-3"
          contentContainerClassName="gap-2 pr-4"
        >
          {MUSCLE_CATEGORIES.map((cat) => {
            const active = muscleFilter === cat.value;
            return (
              <Pressable
                key={cat.value}
                onPress={() => setMuscleFilter(cat.value)}
                className={`rounded-full border px-3.5 py-1.5 ${
                  active
                    ? "border-accent bg-accent"
                    : "border-border bg-surface"
                }`}
              >
                <Text
                  className={`text-xs font-bold ${
                    active ? "text-background" : "text-txt-secondary"
                  }`}
                >
                  {cat.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Difficulty & Equipment Filter Row */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mt-2.5 mb-3"
          contentContainerClassName="gap-2 pr-4"
        >
          {DIFFICULTIES.map((diff) => {
            const active = difficultyFilter === diff.value;
            return (
              <Pressable
                key={diff.value}
                onPress={() => setDifficultyFilter(diff.value)}
                className={`rounded-xl border px-3 py-1 ${
                  active
                    ? "border-accent/60 bg-accent/15"
                    : "border-border bg-surface-elevated"
                }`}
              >
                <Text
                  className={`text-[11px] font-semibold ${
                    active ? "text-accent" : "text-txt-muted"
                  }`}
                >
                  {diff.label}
                </Text>
              </Pressable>
            );
          })}
          <View className="w-[1px] bg-border mx-1" />
          {EQUIPMENTS.map((eq) => {
            const active = equipmentFilter === eq.value;
            return (
              <Pressable
                key={eq.value}
                onPress={() => setEquipmentFilter(eq.value)}
                className={`rounded-xl border px-3 py-1 ${
                  active
                    ? "border-accent/60 bg-accent/15"
                    : "border-border bg-surface-elevated"
                }`}
              >
                <Text
                  className={`text-[11px] font-semibold ${
                    active ? "text-accent" : "text-txt-muted"
                  }`}
                >
                  {eq.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerClassName="px-5 pb-28 gap-3"
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ExerciseCard
            exercise={item}
            onPress={() => setSelectedExercise(item)}
          />
        )}
        ListEmptyComponent={
          <View className="mt-12 items-center rounded-card border border-border bg-surface px-6 py-10">
            <Ionicons name="search-outline" size={32} color={COLORS.textMuted} />
            <Text className="mt-3 text-base font-bold text-txt-primary">
              No exercises found
            </Text>
            <Text className="mt-1 text-center text-xs text-txt-muted">
              Try clearing your search or adjusting filters.
            </Text>
          </View>
        }
      />

      {/* Exercise Detail Modal */}
      <Modal
        visible={selectedExercise !== null}
        animationType="slide"
        transparent
        onRequestClose={() => setSelectedExercise(null)}
      >
        <View className="flex-1 justify-end bg-black/80">
          {selectedExercise && (
            <View className="max-h-[88%] rounded-t-3xl border-t border-border bg-surface p-5">
              <View className="flex-row items-start justify-between">
                <View className="flex-1 pr-3">
                  <Text className="text-xs font-bold uppercase tracking-widest text-accent">
                    {formatLabel(selectedExercise.muscleGroup)} ·{" "}
                    {formatLabel(selectedExercise.equipment)}
                  </Text>
                  <Text className="mt-1 text-2xl font-extrabold text-txt-primary">
                    {selectedExercise.name}
                  </Text>
                </View>
                <Pressable
                  onPress={() => setSelectedExercise(null)}
                  className="h-9 w-9 items-center justify-center rounded-full bg-surface-elevated"
                >
                  <Ionicons name="close" size={20} color={COLORS.textPrimary} />
                </Pressable>
              </View>

              {/* Quick Stats */}
              <View className="mt-4 flex-row gap-2.5">
                <View className="flex-1 rounded-xl border border-border bg-background p-3">
                  <Text className="text-[10px] font-bold uppercase text-txt-muted">
                    Target
                  </Text>
                  <Text className="mt-0.5 text-sm font-extrabold text-accent">
                    {selectedExercise.defaultSets} × {selectedExercise.defaultReps}
                  </Text>
                </View>
                <View className="flex-1 rounded-xl border border-border bg-background p-3">
                  <Text className="text-[10px] font-bold uppercase text-txt-muted">
                    Rest
                  </Text>
                  <Text className="mt-0.5 text-sm font-extrabold text-txt-primary">
                    {selectedExercise.restSeconds > 0
                      ? `${selectedExercise.restSeconds}s`
                      : "N/A"}
                  </Text>
                </View>
                <View className="flex-1 rounded-xl border border-border bg-background p-3">
                  <Text className="text-[10px] font-bold uppercase text-txt-muted">
                    Level
                  </Text>
                  <Text className="mt-0.5 text-sm font-extrabold text-txt-primary">
                    {formatLabel(selectedExercise.difficulty)}
                  </Text>
                </View>
              </View>

              <ScrollView
                className="mt-5"
                showsVerticalScrollIndicator={false}
                contentContainerClassName="pb-6 gap-5"
              >
                {/* Muscles Worked */}
                {(() => {
                  const target = EXERCISE_MUSCLE_TARGETS[selectedExercise.id];
                  const primaryText =
                    target?.primary ?? formatLabel(selectedExercise.muscleGroup);
                  const secondaryText =
                    target?.secondary ??
                    (selectedExercise.secondaryMuscles?.length
                      ? selectedExercise.secondaryMuscles
                          .map(formatLabel)
                          .join(", ")
                      : undefined);

                  return (
                    <View className="rounded-2xl border border-border bg-background p-4">
                      <Text className="mb-2 text-xs font-bold uppercase tracking-widest text-txt-muted">
                        Muscles Worked
                      </Text>
                      <View className="flex-row items-start">
                        <Text className="w-24 text-xs font-bold text-accent">
                          Primary:
                        </Text>
                        <Text className="flex-1 text-sm font-semibold text-txt-primary">
                          {primaryText}
                        </Text>
                      </View>
                      {secondaryText && (
                        <View className="mt-1.5 flex-row items-start">
                          <Text className="w-24 text-xs font-bold text-txt-muted">
                            Secondary:
                          </Text>
                          <Text className="flex-1 text-sm text-txt-secondary">
                            {secondaryText}
                          </Text>
                        </View>
                      )}
                    </View>
                  );
                })()}

                {/* Instructions */}
                <View>
                  <Text className="mb-2 text-xs font-bold uppercase tracking-widest text-txt-muted">
                    Step-by-Step Instructions
                  </Text>
                  <View className="gap-2">
                    {selectedExercise.instructions.map((step, i) => (
                      <View key={i} className="flex-row">
                        <Text className="mr-2.5 text-xs font-extrabold text-accent">
                          {i + 1}.
                        </Text>
                        <Text className="flex-1 text-sm leading-5 text-txt-secondary">
                          {step}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>

                {/* Common Mistakes */}
                <View>
                  <Text className="mb-2 text-xs font-bold uppercase tracking-widest text-txt-muted">
                    Common Mistakes
                  </Text>
                  <View className="gap-2">
                    {selectedExercise.commonMistakes.map((mistake, i) => (
                      <View key={i} className="flex-row items-start">
                        <Ionicons
                          name="alert-circle-outline"
                          size={15}
                          color={COLORS.warning}
                          style={{ marginTop: 2, marginRight: 8 }}
                        />
                        <Text className="flex-1 text-sm leading-5 text-txt-secondary">
                          {mistake}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>

                {/* Alternatives */}
                {selectedExercise.alternatives.length > 0 && (
                  <View>
                    <Text className="mb-2 text-xs font-bold uppercase tracking-widest text-txt-muted">
                      Alternative Exercises
                    </Text>
                    <View className="flex-row flex-wrap gap-2">
                      {selectedExercise.alternatives.map((altId) => {
                        const altEx = EXERCISES.find((e) => e.id === altId);
                        return (
                          <Pressable
                            key={altId}
                            onPress={() => {
                              if (altEx) setSelectedExercise(altEx);
                            }}
                            className="rounded-xl border border-border-strong bg-surface-elevated px-3.5 py-2"
                          >
                            <Text className="text-xs font-bold text-accent">
                              {altEx ? altEx.name : formatLabel(altId)}
                            </Text>
                          </Pressable>
                        );
                      })}
                    </View>
                  </View>
                )}
              </ScrollView>
            </View>
          )}
        </View>
      </Modal>
    </ScreenContainer>
  );
}
