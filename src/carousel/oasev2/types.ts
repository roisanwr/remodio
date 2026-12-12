import type { OaseV2BgId } from "./backgrounds";

export type OaseV2IconName =
  | "MessageSquare"
  | "PlayCircle"
  | "RefreshCw"
  | "HeartPulse"
  | "Clock"
  | "Sparkles"
  | "Footprints"
  | "Zap"
  | "BellOff"
  | "Timer"
  | "Moon"
  | "PauseCircle"
  | "BookOpen"
  | "Bookmark"
  | "Send"
  | "ShieldCheck";

export type OaseV2SlideDef =
  | {
      kind: "cover";
      bg: OaseV2BgId;
      headline: string;
      badge?: string;
      subtitle: string;
    }
  | {
      kind: "steps";
      bg: OaseV2BgId;
      headline: string;
      steps: { icon: OaseV2IconName; title: string; sub: string }[];
    }
  | {
      kind: "stat";
      bg: OaseV2BgId;
      headline: string;
      conversionPill: string;
      bigNumber: string;
      bigUnit: string;
      bigSub: string;
      /** Opsional bar visual rasio (mis. 2.5 dari 12 bulan) */
      barFilled?: number;
      barTotal?: number;
      takeaway: string;
    }
  | {
      kind: "dalil";
      bg: OaseV2BgId;
      source: string;
      arabic: string;
      quote: string;
      reflection: string;
      /** Lebar maksimum refleksi bawah agar tidak menutup subjek foto kanan-bawah */
      reflectionMaxWidth?: number;
    }
  | {
      kind: "pair";
      bg: OaseV2BgId;
      headline: string;
      items: [
        { icon: OaseV2IconName; title: string; sub: string },
        { icon: OaseV2IconName; title: string; sub: string },
      ];
      reflection: string;
      source: string;
    }
  | {
      kind: "reflection";
      bg: OaseV2BgId;
      headline: string;
      questions: { bold: string; rest: string }[];
      source: string;
      punchLead: string;
      punchQuote: string;
      /** Lebar maksimum blok punchline bawah agar tidak menutupi subjek foto kanan-bawah */
      punchMaxWidth?: number;
    }
  | {
      kind: "checklist";
      bg: OaseV2BgId;
      headline: string;
      subtitle?: string;
      items: string[];
      footerQuote?: string;
      footerSource?: string;
    }
  | {
      kind: "cta";
      bg: OaseV2BgId;
      headline: string;
      reminders: { icon: OaseV2IconName; bold: string; rest: string }[];
      source?: string;
      ctaPrimary: string;
      ctaSecondary: string;
    };

export type OaseV2CarouselDef = {
  id: string;
  slug: string;
  title: string;
  pillar: "agama" | "teknologi" | "marketing";
  caption: string;
  slides: OaseV2SlideDef[];
};
