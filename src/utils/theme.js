// Central design system for the Faculty of Computing Timetable App
// Green + Gold brand, refined for a more advanced / professional feel.

export const colors = {
  // Brand
  primary: "#0E6B3A", // deep forest green
  primaryDark: "#0A4E2A",
  primaryDarker: "#083D21",
  primaryLight: "#E7F5EC",
  primarySoft: "#F0FAF4",

  accent: "#EAB308", // refined gold/yellow
  accentDark: "#A16207",
  accentLight: "#FEF9E7",
  accentSoft: "#FFFBEB",

  // Neutrals
  ink: "#0F172A",
  inkSoft: "#1E293B",
  body: "#475569",
  muted: "#64748B",
  faint: "#94A3B8",
  border: "#E2E8F0",
  borderSoft: "#EEF2F1",
  divider: "#F1F5F4",

  surface: "#FFFFFF",
  background: "#F6F8F7",
  backgroundAlt: "#F1F5F3",

  // Status
  success: "#0E9F5C",
  successBg: "#E9F9F1",
  successBorder: "#BBEBD3",

  warning: "#D97706",
  warningBg: "#FEF6E7",
  warningBorder: "#FBE3AE",

  danger: "#DC2626",
  dangerBg: "#FDECEC",
  dangerBorder: "#F7C6C6",

  info: "#2563EB",
  infoBg: "#EAF1FE",

  white: "#FFFFFF",
  black: "#000000",
  overlay: "rgba(8, 24, 16, 0.55)",
};

export const font = {
  regular: "SpaceGrotesk_400Regular",
  medium: "SpaceGrotesk_500Medium",
  semibold: "SpaceGrotesk_600SemiBold",
  bold: "SpaceGrotesk_700Bold",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 999,
};

export const shadow = {
  card: {
    shadowColor: "#0B4027",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
  },
  raised: {
    shadowColor: "#0B4027",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 6,
  },
  floating: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 10,
  },
};

// Status -> visual mapping used across student + admin screens
export const statusStyles = {
  Ongoing: {
    color: colors.success,
    bg: colors.successBg,
    border: colors.successBorder,
    label: "Ongoing",
  },
  Pending: {
    color: colors.warning,
    bg: colors.warningBg,
    border: colors.warningBorder,
    label: "Pending",
  },
  Cancelled: {
    color: colors.danger,
    bg: colors.dangerBg,
    border: colors.dangerBorder,
    label: "Cancelled",
  },
  Completed: {
    color: colors.info,
    bg: colors.infoBg,
    border: "#C7DBFC",
    label: "Completed",
  },
};

export const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
export const WEEKDAY_SHORT = { Monday: "Mon", Tuesday: "Tue", Wednesday: "Wed", Thursday: "Thu", Friday: "Fri" };

export function getTodayName() {
  return DAY_NAMES[new Date().getDay()];
}

export function formatFullDate(date = new Date()) {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function formatShortDate(date = new Date()) {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}
