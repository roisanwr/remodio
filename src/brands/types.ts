import type { SpringConfig } from "remotion";

export interface BrandColors {
  background: string;
  surface: string;
  surfaceSubtle: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentBright: string;
  accentDeep: string;
  accentSoft: string;
  danger: string;
}

export interface BrandAssets {
  logoMark: string;
  logoFull: string;
}

export interface BrandVoiceConfig {
  gender: "male" | "female";
  tone: string;
  addressing: string;
  /** Local GPU TTS preset/speaker ID (filled once local TTS pipeline is connected) */
  ttsSpeakerId?: string;
}

export interface BrandProfile {
  id: string;
  name: string;
  tagline: string;
  mode: "light" | "dark";
  colors: BrandColors;
  fonts: {
    display: string;
    body: string;
  };
  motion: {
    primarySpring: Partial<SpringConfig>;
    secondarySpring: Partial<SpringConfig>;
    accentSpring: Partial<SpringConfig>;
    transitionFrames: number;
  };
  assets: BrandAssets;
  voice: BrandVoiceConfig;
}
