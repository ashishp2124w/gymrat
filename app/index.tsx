import { Redirect } from "expo-router";

/**
 * Entry route.
 * In Phase 2 this will check persisted onboarding state in Zustand/AsyncStorage
 * and redirect either to "/onboarding" or "/(tabs)".
 */
export default function Index() {
  return <Redirect href="/(tabs)" />;
}
