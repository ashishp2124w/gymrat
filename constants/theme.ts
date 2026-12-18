export const COLORS = {
  background: "#050505",
  surface: "#121212",
  surfaceElevated: "#1A1A1A",
  surfaceMuted: "#232323",
  border: "#262626",
  borderStrong: "#363636",

  accent: "#A3FF12",
  accentDark: "#82CC0E",
  accentMuted: "#203304",
  accentSoft: "rgba(163, 255, 18, 0.14)",

  textPrimary: "#F5F5F5",
  textSecondary: "#A1A1AA",
  textMuted: "#71717A",
  textOnAccent: "#050505",

  success: "#22C55E",
  warning: "#F59E0B",
  danger: "#EF4444",
  info: "#38BDF8",
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  tile: 16,
  card: 20,
  xl: 24,
  pill: 999,
} as const;

export const TYPOGRAPHY = {
  hero: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "800" as const,
    letterSpacing: -0.5,
  },
  title: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: "700" as const,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: "400" as const,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "500" as const,
  },
  label: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: "700" as const,
    letterSpacing: 0.6,
  },
} as const;

export const SHADOWS = {
  card: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  accentGlow: {
    shadowColor: "#A3FF12",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
} as const;
