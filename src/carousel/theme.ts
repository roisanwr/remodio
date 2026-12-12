import { MEMBERA, MEMBERA_DARK, MEMBERA_LIGHT } from "../design-system/brand-membera";

export type CarouselMode = "terang" | "gelap";

export const SLIDE = { width: 1080, height: 1350, pad: 88 } as const;

export type CarouselTheme = {
  bg: string;
  card: string;
  line: string;
  text: string;
  muted: string;
  accent: string;
  /** Latar lingkaran ikon dan warna ikonnya. */
  iconBg: string;
  iconFg: string;
  /** Isian amber (chip/tombol) selalu berteks Ink. */
  chipBg: string;
  chipText: string;
  /** Penanda kata kunci: marker amber di mode terang, warna mint di mode gelap. */
  marker: boolean;
  logo: string;
  mark: string;
  dim: string;
};

export const THEMES: Record<CarouselMode, CarouselTheme> = {
  terang: {
    bg: MEMBERA_LIGHT.bg,
    card: MEMBERA_LIGHT.surface,
    line: MEMBERA_LIGHT.line,
    text: MEMBERA_LIGHT.text,
    muted: MEMBERA_LIGHT.muted,
    accent: MEMBERA_LIGHT.accent,
    iconBg: MEMBERA.forest,
    iconFg: MEMBERA.white,
    chipBg: MEMBERA.amber,
    chipText: MEMBERA.ink,
    marker: true,
    logo: "brands/membera/logo-horizontal.png",
    mark: "brands/membera/logo-mark-transparan.png",
    dim: "#DCD5BF",
  },
  gelap: {
    bg: MEMBERA_DARK.bg,
    card: MEMBERA_DARK.surface,
    line: MEMBERA_DARK.line,
    text: MEMBERA_DARK.text,
    muted: MEMBERA_DARK.muted,
    accent: MEMBERA_DARK.accent,
    iconBg: MEMBERA.mint,
    iconFg: MEMBERA.ink,
    chipBg: MEMBERA.amber,
    chipText: MEMBERA.ink,
    marker: false,
    logo: "brands/membera/logo-horizontal-krem.png",
    mark: "brands/membera/logo-mark-transparan.png",
    dim: "#0F5C58",
  },
};
