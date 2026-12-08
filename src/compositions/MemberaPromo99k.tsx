import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  interpolateColors,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Palette,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { MEMBERA_BRAND } from "../brands/membera";
import { KineticText } from "../components/KineticText";
import { SafeAreaOverlay } from "../components/SafeAreaOverlay";
import { MemberaFrame } from "../components/membera/MemberaFrame";
import type { MemberaPromoProps } from "../schemas/memberaPromo";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const TOTAL_SCENES = 5;

const OptionalSceneAudio: React.FC<{ audioSrc?: string }> = ({ audioSrc }) => {
  if (!audioSrc) return null;
  return <Audio src={staticFile(audioSrc)} />;
};

/* ============================================================================
 * SCENE 1: HOOK — "Digitalisasi Gym = Mahal?"
 * ============================================================================ */
const HookScene: React.FC<{
  data: MemberaPromoProps["scenes"]["hook"];
  showSubtitles: boolean;
}> = ({ data, showSubtitles }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, motion } = MEMBERA_BRAND;

  const badgeIn = spring({ frame, fps, config: motion.primarySpring });
  const card1In = spring({ frame: frame - 18, fps, config: motion.primarySpring });
  const card2In = spring({ frame: frame - 30, fps, config: motion.primarySpring });
  const strikeProgress = interpolate(frame, [52, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stampIn = spring({ frame: frame - 76, fps, config: motion.accentSpring });

  const mythCards = [
    {
      title: "Bikin Aplikasi Custom",
      price: "Rp 50.000.000+",
      note: "Bayar developer + biaya server bulanan",
      progress: card1In,
    },
    {
      title: "Software Gym Ribet",
      price: "Rp 2.000.000 / bln",
      note: "Setup lama, staf bingung, member males pakai",
      progress: card2In,
    },
  ];

  return (
    <MemberaFrame
      sceneIndex={0}
      totalScenes={TOTAL_SCENES}
      sceneDurationInFrames={Math.round(data.durationInSeconds * fps)}
      subtitle={data.voiceoverText}
      showSubtitles={showSubtitles}
    >
      <OptionalSceneAudio audioSrc={data.audioSrc} />
      <div className="flex flex-col gap-7">
        {/* Badge */}
        <div
          className="inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-base font-bold tracking-wider uppercase"
          style={{
            backgroundColor: "#FFF1F2",
            borderColor: "#FECDD3",
            color: colors.danger,
            opacity: badgeIn,
            transform: `translateY(${interpolate(badgeIn, [0, 1], [-14, 0])}px)`,
          }}
        >
          <X size={18} strokeWidth={3} />
          {data.badge}
        </div>

        {/* Headline */}
        <KineticText
          text={data.headline}
          delayFrames={4}
          staggerFrames={3}
          className="text-[76px] leading-[1.04] font-extrabold tracking-tight"
          style={{ color: colors.textPrimary }}
        />

        {/* Myth Cost Cards with animated strikethrough */}
        <div className="relative mt-2 flex flex-col gap-5">
          {mythCards.map((item) => (
            <div
              key={item.title}
              className="relative overflow-hidden rounded-3xl border px-7 py-6 shadow-sm"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
                opacity: item.progress,
                transform: `translateX(${interpolate(item.progress, [0, 1], [-36, 0])}px)`,
              }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div
                    className="text-xl font-bold"
                    style={{ color: colors.textSecondary }}
                  >
                    {item.title}
                  </div>
                  <div
                    className="mt-1 text-lg font-medium"
                    style={{ color: colors.textMuted }}
                  >
                    {item.note}
                  </div>
                </div>
                <div className="relative text-right font-mono text-2xl font-extrabold" style={{ color: colors.danger }}>
                  <span style={{ opacity: interpolate(strikeProgress, [0, 1], [1, 0.5]) }}>
                    {item.price}
                  </span>
                  <div
                    className="pointer-events-none absolute top-1/2 -left-2 -right-2 h-1.5 origin-left rounded-full"
                    style={{
                      backgroundColor: colors.danger,
                      transform: `scaleX(${strikeProgress}) translateY(-50%) rotate(-4deg)`,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}

          {/* Stamp overlay */}
          <div
            className="mx-auto mt-1 inline-flex items-center gap-2.5 rounded-2xl border-2 px-6 py-3 text-xl font-extrabold tracking-wide uppercase shadow-md"
            style={{
              backgroundColor: colors.accentSoft,
              borderColor: colors.accent,
              color: colors.accentDeep,
              opacity: stampIn,
              transform: `scale(${interpolate(stampIn, [0, 1], [0.7, 1])}) rotate(-2deg)`,
            }}
          >
            <Sparkles size={22} />
            Padahal Nggak Harus Semahal Itu
          </div>
        </div>
      </div>
    </MemberaFrame>
  );
};

/* ============================================================================
 * SCENE 2: FLIP 99K — "Mulai Rp 99rb / bln"
 * ============================================================================ */
const Flip99kScene: React.FC<{
  data: MemberaPromoProps["scenes"]["flip99k"];
  showSubtitles: boolean;
}> = ({ data, showSubtitles }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, motion } = MEMBERA_BRAND;

  const badgeIn = spring({ frame, fps, config: motion.primarySpring });
  const heroIn = spring({ frame: frame - 8, fps, config: motion.accentSpring });
  const cardIn = spring({ frame: frame - 26, fps, config: motion.primarySpring });

  const animatedPrice = Math.round(
    interpolate(frame, [10, 42], [0, data.priceK], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const checkIn1 = spring({ frame: frame - 42, fps, config: motion.primarySpring });
  const checkIn2 = spring({ frame: frame - 52, fps, config: motion.primarySpring });

  return (
    <MemberaFrame
      sceneIndex={1}
      totalScenes={TOTAL_SCENES}
      sceneDurationInFrames={Math.round(data.durationInSeconds * fps)}
      subtitle={data.voiceoverText}
      showSubtitles={showSubtitles}
    >
      <OptionalSceneAudio audioSrc={data.audioSrc} />
      <div className="flex flex-col items-start gap-7">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-base font-bold tracking-wider uppercase"
          style={{
            backgroundColor: colors.accentSoft,
            borderColor: "#A7F3D0",
            color: colors.accentDeep,
            opacity: badgeIn,
            transform: `translateY(${interpolate(badgeIn, [0, 1], [-12, 0])}px)`,
          }}
        >
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: colors.accentBright }}
          />
          {data.badge}
        </div>

        {/* Big Price Hero Card */}
        <div
          className="w-full rounded-[36px] border p-10 shadow-lg"
          style={{
            backgroundColor: colors.surface,
            borderColor: "#A7F3D0",
            opacity: heroIn,
            transform: `scale(${interpolate(heroIn, [0, 1], [0.88, 1])})`,
          }}
        >
          <div
            className="text-2xl font-bold tracking-wide uppercase"
            style={{ color: colors.textMuted }}
          >
            Mulai Dari
          </div>

          <div className="mt-2 flex items-baseline gap-2">
            <span
              className="text-5xl font-extrabold"
              style={{ color: colors.textSecondary }}
            >
              Rp
            </span>
            <span
              className="text-[148px] leading-none font-extrabold tracking-tighter"
              style={{ color: colors.accent }}
            >
              {animatedPrice}rb
            </span>
            <span
              className="text-4xl font-bold"
              style={{ color: colors.textMuted }}
            >
              /bln
            </span>
          </div>

          <div
            className="mt-5 h-1.5 w-28 rounded-full"
            style={{ backgroundColor: colors.accentBright }}
          />

          <p
            className="mt-5 text-[32px] leading-snug font-bold"
            style={{ color: colors.textPrimary }}
          >
            {data.subtitle}
          </p>
        </div>

        {/* Quick reassurance pills */}
        <div className="flex flex-col gap-3.5 w-full" style={{ opacity: cardIn }}>
          {[
            { label: "Langsung aktif di browser & HP — nol biaya setup", p: checkIn1 },
            { label: "Cocok buat gym lokal yang baru migrasi dari Excel", p: checkIn2 },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center gap-3.5 rounded-2xl border px-5 py-4"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
                opacity: row.p,
                transform: `translateY(${interpolate(row.p, [0, 1], [16, 0])}px)`,
              }}
            >
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                style={{ backgroundColor: colors.accentSoft, color: colors.accent }}
              >
                <Check size={20} strokeWidth={3} />
              </div>
              <span
                className="text-2xl font-semibold"
                style={{ color: colors.textSecondary }}
              >
                {row.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </MemberaFrame>
  );
};

/* ============================================================================
 * SCENE 3: ISI PAKET 99RB — Live Phone Virtual QR Pass + Auto FIFO + 3 Stats
 * ============================================================================ */
const StarterPackScene: React.FC<{
  data: MemberaPromoProps["scenes"]["starterPack"];
  showSubtitles: boolean;
}> = ({ data, showSubtitles }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, motion } = MEMBERA_BRAND;

  const phoneIn = spring({ frame: frame - 10, fps, config: motion.primarySpring });
  // Laser sweeps down across QR box between frame 24 and 66
  const scanY = interpolate(frame, [24, 66], [0, 188], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const laserOpacity = interpolate(frame, [20, 26, 62, 70], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Check-in success toast pops right after scan finishes
  const toastIn = spring({ frame: frame - 70, fps, config: motion.accentSpring });

  // 3 stat pills pop in sequentially
  const stat1 = spring({ frame: frame - 102, fps, config: motion.primarySpring });
  const stat2 = spring({ frame: frame - 114, fps, config: motion.primarySpring });
  const stat3 = spring({ frame: frame - 126, fps, config: motion.primarySpring });

  const stats = [
    { icon: Building2, value: "1", label: "Cabang", p: stat1 },
    { icon: ShieldCheck, value: "3", label: "Akun Staf", p: stat2 },
    { icon: Users, value: "200", label: "Member", p: stat3 },
  ];

  // Deterministic clean 7x7 QR pattern
  const qrPattern = [
    1, 1, 1, 0, 1, 1, 1,
    1, 0, 1, 1, 1, 0, 1,
    1, 1, 1, 0, 1, 1, 1,
    0, 1, 0, 1, 0, 1, 0,
    1, 0, 1, 1, 1, 0, 1,
    1, 1, 0, 0, 1, 1, 0,
    1, 0, 1, 1, 0, 1, 1,
  ];

  return (
    <MemberaFrame
      sceneIndex={2}
      totalScenes={TOTAL_SCENES}
      sceneDurationInFrames={Math.round(data.durationInSeconds * fps)}
      subtitle={data.voiceoverText}
      showSubtitles={showSubtitles}
    >
      <OptionalSceneAudio audioSrc={data.audioSrc} />
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div
              className="text-base font-bold tracking-wider uppercase"
              style={{ color: colors.accent }}
            >
              {data.badge}
            </div>
            <KineticText
              text={data.headline}
              delayFrames={2}
              staggerFrames={3}
              className="mt-1 text-[58px] leading-[1.06] font-extrabold tracking-tight"
              style={{ color: colors.textPrimary }}
            />
          </div>
          <div
            className="flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-lg font-bold"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
              color: colors.textSecondary,
            }}
          >
            <Smartphone size={22} color={colors.accent} />
            Tanpa Download
          </div>
        </div>

        {/* Hero Smartphone Virtual Pass Card */}
        <div
          className="relative mx-auto w-full rounded-[36px] border-2 p-7 shadow-lg"
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.border,
            opacity: phoneIn,
            transform: `translateY(${interpolate(phoneIn, [0, 1], [32, 0])}px)`,
          }}
        >
          {/* Phone top row */}
          <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: colors.border }}>
            <div className="flex items-center gap-3">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl"
                style={{ backgroundColor: colors.accentSoft }}
              >
                <Img
                  src={staticFile(MEMBERA_BRAND.assets.logoMark)}
                  style={{ height: 28, width: "auto" }}
                />
              </div>
              <div>
                <div className="text-xl font-extrabold" style={{ color: colors.textPrimary }}>
                  {data.memberName}
                </div>
                <div className="text-base font-semibold" style={{ color: colors.accent }}>
                  Member Aktif · Virtual QR Pass
                </div>
              </div>
            </div>
            <div
              className="rounded-xl px-3.5 py-1.5 font-mono text-sm font-bold"
              style={{ backgroundColor: colors.surfaceSubtle, color: colors.textSecondary }}
            >
              MBR-0429
            </div>
          </div>

          {/* QR Code & Scanner Stage */}
          <div className="mt-6 flex items-center gap-7">
            <div
              className="relative flex h-[204px] w-[204px] shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 p-4"
              style={{
                backgroundColor: colors.surface,
                borderColor: toastIn > 0.5 ? colors.accent : colors.border,
              }}
            >
              <div className="grid grid-cols-7 gap-1.5">
                {qrPattern.map((cell, idx) => (
                  <div
                    key={idx}
                    className="h-5 w-5 rounded-[3px]"
                    style={{
                      backgroundColor: cell ? colors.textPrimary : "transparent",
                    }}
                  />
                ))}
              </div>

              {/* Animated Emerald Scanner Laser */}
              <div
                className="pointer-events-none absolute left-2 right-2 h-1.5 rounded-full"
                style={{
                  top: 8 + scanY,
                  opacity: laserOpacity,
                  backgroundColor: colors.accentBright,
                  boxShadow: `0 0 18px 4px ${colors.accentBright}`,
                }}
              />
            </div>

            {/* Right status details */}
            <div className="flex flex-1 flex-col gap-3.5">
              <div className="flex items-center gap-2.5 text-xl font-bold" style={{ color: colors.textPrimary }}>
                <QrCode size={24} color={colors.accent} />
                Scan Check-in 1 Detik
              </div>
              <p className="text-lg leading-snug font-medium" style={{ color: colors.textMuted }}>
                Cukup tunjukkan dari HP member. Kuota sesi PT otomatis terpotong rapi (FIFO).
              </p>

              {/* Animated Check-in Toast */}
              <div
                className="flex items-center gap-3 rounded-2xl border px-4 py-3"
                style={{
                  backgroundColor: colors.accentSoft,
                  borderColor: "#6EE7B7",
                  opacity: toastIn,
                  transform: `scale(${interpolate(toastIn, [0, 1], [0.85, 1])})`,
                }}
              >
                <CheckCircle2 size={26} color={colors.accent} strokeWidth={2.5} />
                <div>
                  <div className="text-lg font-extrabold" style={{ color: colors.accentDeep }}>
                    Check-in Berhasil
                  </div>
                  <div className="text-sm font-bold" style={{ color: colors.accent }}>
                    Sisa {data.remainingSessions} Sesi PT · Auto Potong
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Starter Quota Stat Cards */}
        <div className="grid grid-cols-3 gap-4">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className="flex flex-col items-center rounded-3xl border px-4 py-5 text-center shadow-sm"
                style={{
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  opacity: s.p,
                  transform: `translateY(${interpolate(s.p, [0, 1], [24, 0])}px)`,
                }}
              >
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: colors.accentSoft, color: colors.accent }}
                >
                  <Icon size={24} strokeWidth={2.4} />
                </div>
                <div
                  className="mt-2.5 text-4xl font-extrabold tracking-tight"
                  style={{ color: colors.textPrimary }}
                >
                  {s.value}
                </div>
                <div className="mt-0.5 text-lg font-semibold" style={{ color: colors.textMuted }}>
                  {s.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </MemberaFrame>
  );
};

/* ============================================================================
 * SCENE 4: SIAP NAIK KELAS — Multi-Cabang, RBAC Toggles, Live White-Label Theme
 * ============================================================================ */
const ScaleUpScene: React.FC<{
  data: MemberaPromoProps["scenes"]["scaleUp"];
  showSubtitles: boolean;
}> = ({ data, showSubtitles }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, motion } = MEMBERA_BRAND;

  // Live White-Label color morph across frames (Emerald -> Royal Blue -> Sport Orange -> Emerald)
  const liveAccent = interpolateColors(
    frame,
    [0, 75, 130, 185, 230],
    ["#059669", "#059669", "#2563EB", "#EA580C", "#059669"]
  );

  const activeSwatchIndex = frame < 95 ? 0 : frame < 155 ? 1 : frame < 205 ? 2 : 0;
  const swatches = [
    { name: "Emerald", hex: "#059669" },
    { name: "Cobalt", hex: "#2563EB" },
    { name: "Flame", hex: "#EA580C" },
  ];

  const cardIn = spring({ frame: frame - 10, fps, config: motion.primarySpring });
  const branchCount = Math.round(
    interpolate(frame, [24, 70], [1, 5], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const toggle1 = spring({ frame: frame - 40, fps, config: motion.primarySpring });
  const toggle2 = spring({ frame: frame - 58, fps, config: motion.primarySpring });
  const toggle3 = spring({ frame: frame - 76, fps, config: motion.primarySpring });

  const roles = [
    { role: "Frontdesk", desc: "Scan QR & Loker saja", p: toggle1 },
    { role: "Personal Trainer", desc: "Jadwal & Log Sesi PT", p: toggle2 },
    { role: "Manager Cabang", desc: "Laporan & Pantau Staf", p: toggle3 },
  ];

  return (
    <MemberaFrame
      sceneIndex={3}
      totalScenes={TOTAL_SCENES}
      sceneDurationInFrames={Math.round(data.durationInSeconds * fps)}
      accentColor={liveAccent}
      subtitle={data.voiceoverText}
      showSubtitles={showSubtitles}
    >
      <OptionalSceneAudio audioSrc={data.audioSrc} />
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div>
          <div
            className="text-base font-bold tracking-wider uppercase"
            style={{ color: liveAccent }}
          >
            {data.badge}
          </div>
          <KineticText
            text={data.headline}
            delayFrames={2}
            staggerFrames={3}
            className="mt-1 text-[58px] leading-[1.06] font-extrabold tracking-tight"
            style={{ color: colors.textPrimary }}
          />
        </div>

        {/* Live White-Label Dashboard Preview Card */}
        <div
          className="rounded-[34px] border-2 p-7 shadow-lg"
          style={{
            backgroundColor: colors.surface,
            borderColor: liveAccent,
            opacity: cardIn,
            transform: `translateY(${interpolate(cardIn, [0, 1], [28, 0])}px)`,
          }}
        >
          {/* Top Bar: Branch Counter + White-Label Swatches */}
          <div
            className="flex items-center justify-between border-b pb-5"
            style={{ borderColor: colors.border }}
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl text-white"
                style={{ backgroundColor: liveAccent }}
              >
                <Building2 size={24} />
              </div>
              <div>
                <div className="text-sm font-bold uppercase tracking-wider" style={{ color: colors.textMuted }}>
                  Multi-Cabang Aktif
                </div>
                <div className="text-2xl font-extrabold" style={{ color: colors.textPrimary }}>
                  {branchCount} Cabang Terhubung
                </div>
              </div>
            </div>

            {/* White-label theme switcher indicator */}
            <div
              className="flex items-center gap-2 rounded-full border px-3.5 py-2"
              style={{ borderColor: colors.border, backgroundColor: colors.surfaceSubtle }}
            >
              <Palette size={18} color={liveAccent} />
              {swatches.map((sw, idx) => (
                <div
                  key={sw.name}
                  className="h-5 w-5 rounded-full"
                  style={{
                    backgroundColor: sw.hex,
                    transform: `scale(${idx === activeSwatchIndex ? 1.25 : 0.85})`,
                    boxShadow: idx === activeSwatchIndex ? `0 0 0 3px #FFFFFF, 0 0 0 5px ${sw.hex}` : "none",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Staff Role Access Rows */}
          <div className="mt-5 flex flex-col gap-3.5">
            {roles.map((item) => (
              <div
                key={item.role}
                className="flex items-center justify-between rounded-2xl border px-5 py-4"
                style={{
                  backgroundColor: colors.background,
                  borderColor: colors.border,
                }}
              >
                <div>
                  <div className="text-xl font-extrabold" style={{ color: colors.textPrimary }}>
                    {item.role}
                  </div>
                  <div className="text-base font-medium" style={{ color: colors.textMuted }}>
                    {item.desc}
                  </div>
                </div>

                {/* Animated Switch */}
                <div
                  className="relative h-9 w-16 rounded-full p-1"
                  style={{
                    backgroundColor: item.p > 0.4 ? liveAccent : colors.border,
                  }}
                >
                  <div
                    className="h-7 w-7 rounded-full bg-white shadow"
                    style={{
                      transform: `translateX(${interpolate(item.p, [0, 1], [0, 28])}px)`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* White-label caption strip */}
          <div
            className="mt-5 flex items-center justify-between rounded-2xl px-5 py-3.5 text-white"
            style={{ backgroundColor: liveAccent }}
          >
            <span className="text-lg font-bold">White-Label Branding</span>
            <span className="font-mono text-base font-bold opacity-95">
              Warna Aplikasi = Brand Gym Kamu
            </span>
          </div>
        </div>
      </div>
    </MemberaFrame>
  );
};

/* ============================================================================
 * SCENE 5: CLOSING & CTA
 * ============================================================================ */
const ClosingScene: React.FC<{
  data: MemberaPromoProps["scenes"]["closing"];
  ctaLabel: string;
  ctaSubtext: string;
  showSubtitles: boolean;
}> = ({ data, ctaLabel, ctaSubtext, showSubtitles }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, motion } = MEMBERA_BRAND;

  const logoIn = spring({ frame: frame - 4, fps, config: motion.accentSpring });
  const pillsIn = spring({ frame: frame - 22, fps, config: motion.primarySpring });
  const ctaIn = spring({ frame: frame - 34, fps, config: motion.primarySpring });

  return (
    <MemberaFrame
      sceneIndex={4}
      totalScenes={TOTAL_SCENES}
      sceneDurationInFrames={Math.round(data.durationInSeconds * fps)}
      subtitle={data.voiceoverText}
      showSubtitles={showSubtitles}
      hideHeaderLogo
    >
      <OptionalSceneAudio audioSrc={data.audioSrc} />
      <div className="flex flex-col items-center gap-8 text-center">
        {/* Full Wordmark Logo inside clean elevated card */}
        <div
          className="rounded-[32px] border px-10 py-7 shadow-md"
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.border,
            opacity: logoIn,
            transform: `scale(${interpolate(logoIn, [0, 1], [0.88, 1])})`,
          }}
        >
          <Img
            src={staticFile(MEMBERA_BRAND.assets.logoFull)}
            style={{
              width: 500,
              height: "auto",
              objectFit: "contain",
            }}
          />
        </div>

        {/* Tagline */}
        <KineticText
          text={data.tagline}
          delayFrames={12}
          staggerFrames={3}
          className="justify-center text-[60px] leading-[1.08] font-extrabold tracking-tight"
          style={{ color: colors.textPrimary }}
        />

        {/* Dual-Market Scale Pill */}
        <div
          className="flex items-center gap-4 rounded-full border px-6 py-3 text-xl font-bold shadow-sm"
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.border,
            color: colors.textSecondary,
            opacity: pillsIn,
            transform: `translateY(${interpolate(pillsIn, [0, 1], [16, 0])}px)`,
          }}
        >
          <span>Gym Lokal (1 Cabang)</span>
          <ArrowRight size={22} color={colors.accent} strokeWidth={3} />
          <span style={{ color: colors.accent }}>Multi-Cabang (20+)</span>
        </div>

        {/* Primary Emerald CTA Button */}
        <div
          className="mt-2 flex flex-col items-center gap-4"
          style={{
            opacity: ctaIn,
            transform: `translateY(${interpolate(ctaIn, [0, 1], [22, 0])}px)`,
          }}
        >
          <div
            className="inline-flex items-center gap-3.5 rounded-2xl px-9 py-5 text-3xl font-extrabold text-white shadow-xl"
            style={{
              backgroundColor: colors.accent,
              boxShadow: `0 18px 40px -10px ${colors.accent}88`,
            }}
          >
            {ctaLabel}
            <ArrowRight size={30} strokeWidth={3} />
          </div>
          <div className="text-xl font-semibold" style={{ color: colors.textMuted }}>
            {ctaSubtext}
          </div>
        </div>
      </div>
    </MemberaFrame>
  );
};

/* ============================================================================
 * MAIN COMPOSITION
 * ============================================================================ */
export const MemberaPromo99k: React.FC<MemberaPromoProps> = ({
  showSafeArea,
  showSubtitles,
  ctaLabel,
  ctaSubtext,
  scenes,
}) => {
  const { fps } = useVideoConfig();
  const transitionFrames = MEMBERA_BRAND.motion.transitionFrames;

  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: MEMBERA_BRAND.colors.background }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={Math.round(scenes.hook.durationInSeconds * fps)}>
          <HookScene data={scenes.hook} showSubtitles={showSubtitles} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: transitionFrames })}
        />

        <TransitionSeries.Sequence
          durationInFrames={Math.round(scenes.flip99k.durationInSeconds * fps)}
        >
          <Flip99kScene data={scenes.flip99k} showSubtitles={showSubtitles} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: transitionFrames })}
        />

        <TransitionSeries.Sequence
          durationInFrames={Math.round(scenes.starterPack.durationInSeconds * fps)}
        >
          <StarterPackScene data={scenes.starterPack} showSubtitles={showSubtitles} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: transitionFrames })}
        />

        <TransitionSeries.Sequence
          durationInFrames={Math.round(scenes.scaleUp.durationInSeconds * fps)}
        >
          <ScaleUpScene data={scenes.scaleUp} showSubtitles={showSubtitles} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: transitionFrames })}
        />

        <TransitionSeries.Sequence
          durationInFrames={Math.round(scenes.closing.durationInSeconds * fps)}
        >
          <ClosingScene
            data={scenes.closing}
            ctaLabel={ctaLabel}
            ctaSubtext={ctaSubtext}
            showSubtitles={showSubtitles}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <SafeAreaOverlay visible={showSafeArea} />
    </AbsoluteFill>
  );
};
