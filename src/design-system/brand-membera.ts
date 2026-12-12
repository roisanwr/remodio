/**
 * Token warna brand Membera. Sumber: hasil ekstraksi logo + docs/riset/09-palet-warna-membera.md.
 * Satu sumber kebenaran untuk video, IG, dan kanal lain.
 */
export const MEMBERA = {
  deepTeal: "#014545",
  forest: "#006D58",
  emerald: "#029C6F",
  mint: "#0DD08E",
  neon: "#00F5A0",
  amber: "#F5B83D",
  cream: "#F7F3E8",
  card: "#FFFDF7",
  white: "#FFFFFF",
  ink: "#06201E",
  slate: "#55645F",
  amberText: "#8A5A00",
  alert: "#E5484D",
} as const;

/** Tema terang (utama untuk sekarang) — latar krem hangat, bukan putih murni. */
export const MEMBERA_LIGHT = {
  bg: MEMBERA.cream,
  surface: MEMBERA.card,
  line: "#E6DFCB",
  text: MEMBERA.ink,
  muted: MEMBERA.slate,
  accent: MEMBERA.forest,
  /** Amber hanya sebagai ISIAN (tombol/chip) dengan teks Ink. Jangan jadi warna teks di krem (1.6:1). */
  highlight: MEMBERA.amber,
  highlightText: MEMBERA.amberText,
} as const;

/** Tema gelap — Reels, cover, outro. Teks memakai krem yang sama agar dua mode terasa satu keluarga. */
export const MEMBERA_DARK = {
  bg: MEMBERA.ink,
  surface: MEMBERA.deepTeal,
  line: "#0F5C58",
  text: MEMBERA.cream,
  muted: "#A9CFC4",
  accent: MEMBERA.mint,
  highlight: MEMBERA.amber,
  highlightText: MEMBERA.amber,
} as const;

export const MEMBERA_GRADIENT =
  "linear-gradient(135deg, #0DD08E 0%, #029C6F 45%, #014545 100%)";
