export interface MuscleTargetDetail {
  primary: string;
  secondary?: string;
}

export const EXERCISE_MUSCLE_TARGETS: Record<string, MuscleTargetDetail> = {
  // Chest
  "machine-chest-press": {
    primary: "Chest",
    secondary: "Front Deltoids, Triceps",
  },
  "incline-db-press": {
    primary: "Upper Chest",
    secondary: "Front Deltoids, Triceps",
  },
  "pec-deck": {
    primary: "Chest",
    secondary: "Front Deltoids",
  },
  "db-bench-press": {
    primary: "Middle Chest",
    secondary: "Triceps, Front Deltoids",
  },
  "chest-fly": {
    primary: "Chest",
    secondary: "Front Deltoids",
  },

  // Back
  "lat-pulldown": {
    primary: "Latissimus Dorsi (Lats)",
    secondary: "Biceps, Upper Back",
  },
  "cable-row": {
    primary: "Middle Back",
    secondary: "Lats, Biceps",
  },
  "db-row": {
    primary: "Lats",
    secondary: "Rhomboids, Trapezius, Biceps",
  },
  "chest-supported-row": {
    primary: "Middle Back, Lats",
    secondary: "Rear Deltoids, Biceps",
  },
  "face-pulls": {
    primary: "Rear Deltoids, Middle/Lower Trapezius",
    secondary: "Rotator Cuff",
  },

  // Shoulders
  "shoulder-press": {
    primary: "Front and Side Deltoids",
    secondary: "Triceps",
  },
  "lateral-raises": {
    primary: "Side Deltoids",
  },
  "front-raise": {
    primary: "Front Deltoids",
  },
  "reverse-pec-deck": {
    primary: "Rear Deltoids",
    secondary: "Rhomboids",
  },
  shrugs: {
    primary: "Upper Trapezius",
  },

  // Legs
  "goblet-squat": {
    primary: "Quadriceps",
    secondary: "Glutes, Core",
  },
  "leg-press": {
    primary: "Quadriceps",
    secondary: "Glutes, Hamstrings",
  },
  "leg-extension": {
    primary: "Quadriceps",
  },
  "leg-curl": {
    primary: "Hamstrings",
  },
  "romanian-deadlift": {
    primary: "Hamstrings, Glutes",
    secondary: "Lower Back",
  },
  "calf-raises": {
    primary: "Calves",
  },

  // Arms
  "db-curl": {
    primary: "Biceps",
    secondary: "Brachialis, Forearms",
  },
  "hammer-curl": {
    primary: "Brachialis, Brachioradialis",
    secondary: "Biceps",
  },
  "preacher-curl": {
    primary: "Biceps Brachii",
  },
  "triceps-pushdown": {
    primary: "Triceps (All Three Heads)",
  },
  "overhead-triceps-ext": {
    primary: "Triceps (Long Head)",
  },
};
