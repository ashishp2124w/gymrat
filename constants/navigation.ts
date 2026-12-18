import type { Ionicons } from "@expo/vector-icons";

export type TabRouteName =
  | "index"
  | "workouts"
  | "exercises"
  | "progress"
  | "profile";

export interface TabItemConfig {
  name: TabRouteName;
  label: string;
  activeIcon: keyof typeof Ionicons.glyphMap;
  inactiveIcon: keyof typeof Ionicons.glyphMap;
}

export const TAB_ITEMS: readonly TabItemConfig[] = [
  {
    name: "index",
    label: "Home",
    activeIcon: "home",
    inactiveIcon: "home-outline",
  },
  {
    name: "workouts",
    label: "Plans",
    activeIcon: "calendar",
    inactiveIcon: "calendar-outline",
  },
  {
    name: "exercises",
    label: "Library",
    activeIcon: "barbell",
    inactiveIcon: "barbell-outline",
  },
  {
    name: "progress",
    label: "Progress",
    activeIcon: "stats-chart",
    inactiveIcon: "stats-chart-outline",
  },
  {
    name: "profile",
    label: "Profile",
    activeIcon: "person",
    inactiveIcon: "person-outline",
  },
] as const;
