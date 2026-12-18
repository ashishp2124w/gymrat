export type Gender = "male" | "female" | "other" | "prefer_not_to_say";

export type FitnessGoal =
  | "muscle_building"
  | "weight_loss"
  | "strength"
  | "general_fitness";

export type ExperienceLevel = "beginner" | "intermediate" | "advanced";

export type WorkoutLocation = "gym" | "home" | "both";

export type MuscleGroup =
  | "chest"
  | "back"
  | "shoulders"
  | "biceps"
  | "triceps"
  | "legs"
  | "glutes"
  | "core"
  | "cardio"
  | "full_body";

export type EquipmentType =
  | "barbell"
  | "dumbbell"
  | "cable"
  | "machine"
  | "bodyweight"
  | "kettlebell"
  | "bands";

export interface UserProfile {
  name: string;
  age: number;
  gender?: Gender;
  heightCm: number;
  weightKg: number;
  goal: FitnessGoal;
  experience: ExperienceLevel;
  daysPerWeek: number;
  location: WorkoutLocation;
  onboardingCompleted: boolean;
  createdAt: string;
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  secondaryMuscles?: MuscleGroup[];
  equipment: EquipmentType;
  difficulty: ExperienceLevel;
  defaultSets: number;
  defaultReps: string;
  restSeconds: number;
  image?: string;
  instructions: string[];
  commonMistakes: string[];
  alternatives: string[];
}

export interface WorkoutExerciseTarget {
  exerciseId: string;
  sets: number;
  reps: string;
  restSeconds: number;
}

export interface WorkoutDay {
  id: string;
  dayOfWeek:
    | "Monday"
    | "Tuesday"
    | "Wednesday"
    | "Thursday"
    | "Friday"
    | "Saturday"
    | "Sunday";
  title: string;
  focus: MuscleGroup[];
  estimatedMinutes: number;
  isRestDay: boolean;
  exercises: WorkoutExerciseTarget[];
}

export interface WorkoutPlan {
  id: string;
  name: string;
  description: string;
  level: ExperienceLevel;
  daysPerWeek: number;
  schedule: WorkoutDay[];
}

export interface LoggedSet {
  setNumber: number;
  weightKg: number;
  reps: number;
  completed: boolean;
}

export interface CompletedExerciseLog {
  exerciseId: string;
  exerciseName: string;
  sets: LoggedSet[];
  skipped: boolean;
}

export interface CompletedWorkoutRecord {
  id: string;
  planId: string;
  dayId: string;
  title: string;
  date: string; // ISO string
  durationSeconds: number;
  totalVolumeKg: number;
  exercises: CompletedExerciseLog[];
}

export interface WeightEntry {
  id: string;
  date: string; // ISO string
  weightKg: number;
}
