/**
 * Sumber Kebenaran (SSOT) brand Pondok IT Oase Ilmu — oasev2 (Sky Juz Light).
 *
 * Filosofi v2:
 * - Fokus penuh pada 1 tema terang yang matang ("Sky Juz") sebelum membuat pasangan gelapnya.
 * - Disiplin editorial: tipografi besar (104–116 px), ruang napas lega (pad 88 px),
 *   header/footer minimalis tanpa tumpukan pill & kotak ganda.
 * - Berakar pada warna resmi logo Oase Ilmu (#293B8F & #F79420) di atas kanvas biru langit tenang.
 */

export const OASEV2_SLIDE = {
  width: 1080,
  height: 1350,
  pad: 88,
} as const;

export const OASEV2_BRAND = {
  id: "oasev2",
  name: "Pondok IT Oase Ilmu",
  shortName: "OASE ILMU",
  tagline: "Jago IT, Jago Ngaji",
  assets: {
    mark: "brands/oase/logo-mark.png",
    horizontal: "brands/oase/logo-horizontal.png",
  },
  contact: {
    website: "oaseilmu.com",
    instagram: "@pondokitoaseilmu",
    whatsapp: "085175455334",
  },
} as const;

export const OASEV2_SKY_JUZ = {
  id: "sky-juz",
  mode: "terang" as const,
  label: "SKY JUZ",
  /** Latar biru langit lembut — gradasi airy ke horizon */
  bg: "#E6F2FC",
  bgLight: "#F4F9FE",
  bgDeep: "#CFE5F9",
  /** Permukaan kartu & kaca buram */
  surface: "#FFFFFF",
  surfaceGlass: "rgba(255, 255, 255, 0.80)",
  /** Garis struktural halus */
  line: "#B8D6EE",
  lineStrong: "#8CB9E3",
  /** Teks utama (navy pekat, kontras ~15:1 di atas #E6F2FC) */
  text: "#0E1B3D",
  /** Teks sekunder / body (slate biru, kontras ~6.5:1) */
  muted: "#3B5378",
  /** Aksen penekanan kata kunci headline (Royal Cobalt Oase, kontras ~8.6:1) */
  accent: "#243894",
  /** Biru cerulean menengah untuk kedalaman arsitektural */
  cerulean: "#3E67C8",
  /** Aksen hangat matahari pagi — khusus tombol CTA & titik fokus mikro */
  tangerine: "#F79420",
  tangerineSoft: "#FFB252",
  /** Tombol / chip utama */
  chipBg: "#F79420",
  chipText: "#0E1B3D",
  /** Dot indikator non-aktif */
  dim: "#B7D4EC",
  /** Aset logo */
  mark: OASEV2_BRAND.assets.mark,
  logo: OASEV2_BRAND.assets.horizontal,
} as const;

export const OASEV2_OASE_PILL = {
  id: "oase-pill",
  mode: "gelap" as const,
  label: "OASE PILL",
  /** Latar biru royal malam berdimensi (lebih dalam dari #233585 agar mewah & kontras) */
  bg: "#162362",
  bgLight: "#233585",
  bgDeep: "#0D1644",
  /** Ciri khas Oase Pill: kartu putih bersih kontras tinggi (*inverted*) */
  surface: "#FFFFFF",
  surfaceGlass: "rgba(255, 255, 255, 0.96)",
  cardText: "#0E1B3D",
  cardMuted: "#44557C",
  cardLine: "#D9E3F5",
  cardShadow: "0 22px 50px rgba(7, 13, 42, 0.36)",
  /** Garis struktural halus di atas kanvas gelap */
  line: "rgba(186, 206, 255, 0.22)",
  lineStrong: "rgba(186, 206, 255, 0.42)",
  /** Teks utama di atas kanvas gelap */
  text: "#FFFFFF",
  /** Teks sekunder / body di atas kanvas gelap */
  muted: "#C4D3FA",
  /** Penekanan kata kunci headline (Tangerine-Gold hangat bercahaya) */
  accent: "#FFA630",
  /** Biru safir menengah untuk kedalaman arsitektural */
  cerulean: "#4967D6",
  /** Aksen hangat matahari/lampu masjid */
  tangerine: "#F79420",
  tangerineSoft: "#FFB656",
  /** Tombol / chip utama */
  chipBg: "#FFA630",
  chipText: "#0E1B3D",
  /** Dot indikator non-aktif */
  dim: "#3B4FA3",
  /** Aset logo */
  mark: OASEV2_BRAND.assets.mark,
  logo: OASEV2_BRAND.assets.horizontal,
} as const;

export type OaseV2Theme = typeof OASEV2_SKY_JUZ;
export type OaseV2DarkTheme = typeof OASEV2_OASE_PILL;
