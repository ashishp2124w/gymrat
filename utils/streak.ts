import type { CompletedWorkoutRecord } from "@/types";

function toLocalDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function calculateWorkoutStreak(
  completedWorkouts: CompletedWorkoutRecord[]
): number {
  if (completedWorkouts.length === 0) return 0;

  const uniqueDays = new Set(
    completedWorkouts.map((w) => toLocalDateKey(new Date(w.date)))
  );

  const cursor = new Date();
  const todayKey = toLocalDateKey(cursor);

  // If no workout logged today yet, check starting from yesterday
  if (!uniqueDays.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1);
    if (!uniqueDays.has(toLocalDateKey(cursor))) {
      return 0;
    }
  }

  let streak = 0;
  while (uniqueDays.has(toLocalDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}
