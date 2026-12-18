import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { clearAllAppData, zustandAsyncStorage } from "@/services";
import type { UserProfile } from "@/types";

export interface UserPreferences {
  notificationsEnabled: boolean;
  restTimerSound: boolean;
  weightUnit: "kg" | "lbs";
  themeMode: "dark";
  language: "en" | "hi-Latn";
}

interface UserState {
  profile: UserProfile | null;
  preferences: UserPreferences;
  _hasHydrated: boolean;

  setHasHydrated: (hydrated: boolean) => void;
  setProfile: (profile: UserProfile) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  updatePreferences: (updates: Partial<UserPreferences>) => void;
  resetAllData: () => Promise<void>;
}

const DEFAULT_PREFERENCES: UserPreferences = {
  notificationsEnabled: true,
  restTimerSound: true,
  weightUnit: "kg",
  themeMode: "dark",
  language: "en",
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      profile: null,
      preferences: DEFAULT_PREFERENCES,
      _hasHydrated: false,

      setHasHydrated: (hydrated) => set({ _hasHydrated: hydrated }),

      setProfile: (profile) => set({ profile }),

      updateProfile: (updates) =>
        set((state) => ({
          profile: state.profile ? { ...state.profile, ...updates } : null,
        })),

      updatePreferences: (updates) =>
        set((state) => ({
          preferences: { ...state.preferences, ...updates },
        })),

      resetAllData: async () => {
        await clearAllAppData();
        set({
          profile: null,
          preferences: DEFAULT_PREFERENCES,
        });
      },
    }),
    {
      name: "fittrack-user-storage",
      storage: createJSONStorage(() => zustandAsyncStorage),
      partialize: (state) => ({
        profile: state.profile,
        preferences: state.preferences,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
