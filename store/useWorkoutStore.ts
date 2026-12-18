import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { WORKOUT_PLANS } from "@/data";
import { zustandAsyncStorage } from "@/services";
import type {
  CompletedWorkoutRecord,
  WeightEntry,
  WorkoutDay,
  WorkoutPlan,
} from "@/types";

interface WorkoutState {
  selectedPlanId: string;
  completedWorkouts: CompletedWorkoutRecord[];
  weightHistory: WeightEntry[];

  selectPlan: (planId: string) => void;
  addCompletedWorkout: (record: CompletedWorkoutRecord) => void;
  addWeightEntry: (weightKg: number) => void;
  clearWorkouts: () => void;
}

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set) => ({
      selectedPlanId: "five-day-muscle",
      completedWorkouts: [],
      weightHistory: [],

      selectPlan: (planId) => set({ selectedPlanId: planId }),

      addCompletedWorkout: (record) =>
        set((state) => ({
          completedWorkouts: [record, ...state.completedWorkouts],
        })),

      addWeightEntry: (weightKg) =>
        set((state) => ({
          weightHistory: [
            ...state.weightHistory,
            {
              id: `wt-${Date.now()}`,
              date: new Date().toISOString(),
              weightKg,
            },
          ],
        })),

      clearWorkouts: () =>
        set({
          selectedPlanId: "five-day-muscle",
          completedWorkouts: [],
          weightHistory: [],
        }),
    }),
    {
      name: "fittrack-workout-storage",
      storage: createJSONStorage(() => zustandAsyncStorage),
    }
  )
);

const DAYS_ORDER: WorkoutDay["dayOfWeek"][] = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function getTodayDayName(): WorkoutDay["dayOfWeek"] {
  return DAYS_ORDER[new Date().getDay()];
}

export function getActivePlan(planId: string): WorkoutPlan {
  return (
    WORKOUT_PLANS.find((plan) => plan.id === planId) ?? WORKOUT_PLANS[0]
  );
}
