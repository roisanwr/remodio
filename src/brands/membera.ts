import { MOTION_SPRINGS } from "../design-system/motion";
import type { BrandProfile } from "./types";

/**
 * Membera Brand Profile
 * Vibe: Light Mode, Tech Klasik & Clean, Energik & Sporty, Emerald-Teal Accent.
 * Colors harmonized with public/brands/membera/logo-mark.png & logo-full.png.
 */
export const MEMBERA_BRAND: BrandProfile = {
  id: "membera",
  name: "Membera",
  tagline: "Sistem Gym Modern, Dari 1 Cabang Sampai Skala Nasional.",
  mode: "light",
  colors: {
    background: "#F8FAFC",
    surface: "#FFFFFF",
    surfaceSubtle: "#F1F5F9",
    border: "#E2E8F0",
    textPrimary: "#0F172A",
    textSecondary: "#334155",
    textMuted: "#64748B",
    accent: "#059669",
    accentBright: "#10B981",
    accentDeep: "#0B6B5F",
    accentSoft: "#ECFDF5",
    danger: "#E11D48",
  },
  fonts: {
    display: "Plus Jakarta Sans",
    body: "Plus Jakarta Sans",
  },
  motion: {
    // Sporty & energetic pacing: crisp snappy entrances
    primarySpring: MOTION_SPRINGS.snappy,
    secondarySpring: MOTION_SPRINGS.smooth,
    accentSpring: MOTION_SPRINGS.pop,
    transitionFrames: 12,
  },
  assets: {
    logoMark: "brands/membera/logo-mark.png",
    logoFull: "brands/membera/logo-full.png",
  },
  voice: {
    gender: "male",
    tone: "santai profesional, energik, sporty, to-the-point",
    addressing: "kamu",
  },
};
