import { fitText } from "@remotion/layout-utils";
import {
  Atom,
  BookOpen,
  Brain,
  Car,
  Clock,
  Cloud,
  Code,
  Cpu,
  Database,
  Eye,
  Filter,
  Globe,
  House,
  Key,
  Lightbulb,
  Lock,
  Mail,
  MessageCircle,
  Package,
  Scissors,
  Search,
  Server,
  Smartphone,
  Sun,
  User,
  Users,
  Wallet,
  Waves,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { MOTION_SPRINGS } from "../design-system/motion";
import type { IconName } from "./schema";
import { BOX, COLORS, font } from "./theme";

const ICONS: Record<IconName, LucideIcon> = {
  matahari: Sun,
  mata: Eye,
  awan: Cloud,
  udara: Wind,
  gelombang: Waves,
  partikel: Atom,
  ide: Lightbulb,
  otak: Brain,
  orang: User,
  "orang-banyak": Users,
  hp: Smartphone,
  server: Server,
  database: Database,
  internet: Globe,
  pesan: MessageCircle,
  surat: Mail,
  paket: Package,
  kunci: Key,
  gembok: Lock,
  cari: Search,
  saring: Filter,
  potong: Scissors,
  cpu: Cpu,
  kode: Code,
  buku: BookOpen,
  uang: Wallet,
  jam: Clock,
  rumah: House,
  mobil: Car,
  kilat: Zap,
};

export const Icon: React.FC<{ name: IconName; size: number; color: string }> = ({
  name,
  size,
  color,
}) => {
  const Component = ICONS[name];
  return <Component size={size} color={color} strokeWidth={1.8} />;
};

/** 0 → 1 mulai pada frame lokal `at`. */
export const useReveal = (at: number, preset: keyof typeof MOTION_SPRINGS = "smooth") => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - at, fps, config: MOTION_SPRINGS[preset] });
};

export const Reveal: React.FC<{
  at: number;
  y?: number;
  x?: number;
  preset?: keyof typeof MOTION_SPRINGS;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ at, y = 40, x = 0, preset, style, children }) => {
  const p = useReveal(at, preset);
  return (
    <div
      style={{
        ...style,
        opacity: Math.min(1, p),
        translate: `${(1 - p) * x}px ${(1 - p) * y}px`,
      }}
    >
      {children}
    </div>
  );
};

/** Ukuran judul: sebesar `max`, diperkecil hanya bila ada kata yang lebih lebar dari kotak. */
export const headlineSize = (text: string, max: number, width: number = BOX.width) => {
  const longest = text.split(/\s+/).reduce((a, b) => (b.length > a.length ? b : a), "");
  const { fontSize } = fitText({
    text: longest,
    withinWidth: width,
    fontFamily: font.fontFamily,
    fontWeight: "800",
  });
  return Math.min(max, Math.floor(fontSize));
};

export const Headline: React.FC<{
  text: string;
  accent: string;
  highlight?: string[];
  max?: number;
  /** false = sudah terlihat sejak frame 0 (untuk hook). */
  animate?: boolean;
}> = ({ text, accent, highlight = [], max = 96, animate = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clean = (w: string) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  const marked = new Set(highlight.map(clean));

  return (
    <div
      style={{
        textWrap: "balance",
        fontSize: headlineSize(text, max),
        fontWeight: 800,
        lineHeight: 1.14,
        letterSpacing: "-0.02em",
        textAlign: "center",
      }}
    >
      {text.split(/\s+/).map((word, i) => {
        const p = animate
          ? spring({ frame: frame - i * 2, fps, config: MOTION_SPRINGS.snappy })
          : 1;
        return (
          <React.Fragment key={`${word}-${i}`}>
          {i > 0 ? " " : null}
          <span
            style={{
              display: "inline-block",
              opacity: Math.min(1, p),
              translate: `0px ${(1 - p) * 36}px`,
              color: marked.has(clean(word)) ? accent : COLORS.text,
            }}
          >
            {word}
          </span>
          </React.Fragment>
        );
      })}
    </div>
  );
};

export const cardStyle: React.CSSProperties = {
  background: COLORS.surface,
  border: `3px solid ${COLORS.line}`,
  borderRadius: 36,
};

/** Latar tunggal di luar transisi, bergerak pelan agar layar tidak pernah diam total. */
export const Background: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const glow = (x: number, y: number, size: number, color: string) => (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color} 0%, transparent 68%)`,
      }}
    />
  );
  return (
    <AbsoluteFill style={{ background: COLORS.bg, overflow: "hidden" }}>
      {glow(200 + Math.sin(frame / 70) * 140, 380 + Math.cos(frame / 90) * 120, 1200, `${accent}2e`)}
      {glow(880 + Math.cos(frame / 80) * 130, 1560 + Math.sin(frame / 60) * 110, 1300, "#4a6cff30")}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${COLORS.line} 2px, transparent 2px)`,
          backgroundSize: "56px 56px",
          backgroundPosition: `0px ${-frame * 0.6}px`,
          opacity: 0.45,
        }}
      />
    </AbsoluteFill>
  );
};

export const ProgressBar: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        height: 12,
        width: `${interpolate(frame, [0, durationInFrames - 1], [0, 100])}%`,
        background: accent,
      }}
    />
  );
};
