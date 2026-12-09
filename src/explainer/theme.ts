import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { CAPTION_TOP, SAFE } from "./theme-layout";

export const font = loadFont("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin"],
});

export const COLORS = {
  bg: "#0b0f1a",
  surface: "#161d2f",
  line: "#2b3552",
  text: "#f5f7ff",
  muted: "#aab5d1",
} as const;

/** Margin kiri dilebarkan agar konten terlihat nyaris di tengah walau sisi kanan dipakai tombol platform. */
const LEFT = 140;

export const BOX = {
  left: LEFT,
  width: 1080 - LEFT - SAFE.right,
  /** Area judul + visual. */
  top: SAFE.top + 50,
  height: 1050,
  captionTop: CAPTION_TOP,
  captionHeight: 190,
} as const;
