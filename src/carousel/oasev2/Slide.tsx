import React from "react";
import { Img, staticFile } from "remotion";
import { loadFont as loadAmiri } from "@remotion/google-fonts/Amiri";
import {
  ArrowRight,
  BellOff,
  Bookmark,
  BookOpen,
  Clock,
  Footprints,
  Globe,
  HeartPulse,
  Instagram,
  MessageSquare,
  Moon,
  PauseCircle,
  Phone,
  PlayCircle,
  RefreshCw,
  Send,
  ShieldCheck,
  Sparkles,
  Timer,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { OASEV2_BRAND, OASEV2_SKY_JUZ as T } from "../../design-system/brand-oasev2";
import { OASEV2_CAROUSELS } from "./content";
import { OaseV2Body, OaseV2Frame, OaseV2Headline, renderOaseV2Rich } from "./Frame";
import type { OaseV2IconName, OaseV2SlideDef } from "./types";

const { fontFamily: arabicFont } = loadAmiri("normal", {
  weights: ["400", "700"],
  subsets: ["arabic"],
});

const ICONS: Record<OaseV2IconName, LucideIcon> = {
  MessageSquare,
  PlayCircle,
  RefreshCw,
  HeartPulse,
  Clock,
  Sparkles,
  Footprints,
  Zap,
  BellOff,
  Timer,
  Moon,
  PauseCircle,
  BookOpen,
  Bookmark,
  Send,
  ShieldCheck,
};

/* ---------- Elemen reusable editorial ---------- */

const GlassCard: React.FC<{
  padding?: string;
  radius?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ padding = "36px 42px", radius = 36, style, children }) => (
  <div
    style={{
      background: "rgba(255, 255, 255, 0.86)",
      border: `2px solid ${T.line}`,
      borderRadius: radius,
      padding,
      boxShadow: "0 18px 42px rgba(14, 27, 61, 0.06)",
      ...style,
    }}
  >
    {children}
  </div>
);

const IconBadge: React.FC<{
  icon: OaseV2IconName;
  size?: number;
  warm?: boolean;
}> = ({ icon, size = 76, warm = false }) => {
  const Icon = ICONS[icon];
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        background: warm ? T.tangerine : T.accent,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <Icon size={size * 0.48} color={warm ? T.text : "#FFFFFF"} strokeWidth={2.4} />
    </div>
  );
};

/* ---------- 8 Varian Layout Bersih (Standar Editorial Membera untuk Sky Juz) ---------- */

const CoverView: React.FC<{ s: Extract<OaseV2SlideDef, { kind: "cover" }> }> = ({ s }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
    <OaseV2Headline size={114}>{renderOaseV2Rich(s.headline)}</OaseV2Headline>

    {s.badge ? (
      <div style={{ marginTop: 36 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "16px 34px",
            borderRadius: 999,
            background: T.text,
            color: "#FFFFFF",
            fontSize: 36,
            fontWeight: 800,
            letterSpacing: "-0.015em",
          }}
        >
          {s.badge}
        </div>
      </div>
    ) : null}

    <div style={{ height: 46 }} />
    <OaseV2Body>{s.subtitle}</OaseV2Body>
    <div style={{ height: 64 }} />

    <div
      style={{
        width: 122,
        height: 122,
        borderRadius: 61,
        background: T.chipBg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 16px 36px rgba(247, 148, 32, 0.30)",
      }}
    >
      <ArrowRight size={60} color={T.chipText} strokeWidth={2.8} />
    </div>
  </div>
);

const StepsView: React.FC<{ s: Extract<OaseV2SlideDef, { kind: "steps" }> }> = ({ s }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
    <OaseV2Headline size={96}>{renderOaseV2Rich(s.headline)}</OaseV2Headline>
    <div style={{ height: 52 }} />

    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      {s.steps.map((st, idx) => {
        const isLast = idx === s.steps.length - 1;
        return (
          <GlassCard
            key={st.title}
            padding="30px 36px"
            radius={32}
            style={{
              background: isLast ? "rgba(255, 255, 255, 0.94)" : "rgba(255, 255, 255, 0.84)",
              borderColor: isLast ? T.accent : T.line,
              display: "flex",
              alignItems: "center",
              gap: 28,
            }}
          >
            <IconBadge icon={st.icon} size={82} warm={isLast} />
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: isLast ? T.tangerine : T.accent,
                    fontFamily: "monospace",
                  }}
                >
                  0{idx + 1}
                </span>
                <span style={{ fontSize: 38, fontWeight: 800, color: T.text, lineHeight: 1.15 }}>
                  {st.title}
                </span>
              </div>
              <div style={{ fontSize: 29, fontWeight: 500, color: T.muted, lineHeight: 1.35 }}>
                {st.sub}
              </div>
            </div>
          </GlassCard>
        );
      })}
    </div>
  </div>
);

const StatView: React.FC<{ s: Extract<OaseV2SlideDef, { kind: "stat" }> }> = ({ s }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
    <OaseV2Headline size={88}>{renderOaseV2Rich(s.headline)}</OaseV2Headline>

    <GlassCard padding="46px 52px" radius={42} style={{ background: "rgba(255, 255, 255, 0.90)" }}>
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          padding: "12px 26px",
          borderRadius: 999,
          background: T.chipBg,
          color: T.chipText,
          fontSize: 30,
          fontWeight: 800,
        }}
      >
        <Zap size={28} strokeWidth={2.6} />
        {s.conversionPill}
      </div>

      <div style={{ display: "flex", alignItems: "baseline", gap: 22, marginTop: 26, whiteSpace: "nowrap" }}>
        <span
          style={{
            fontSize: 184,
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: "-0.045em",
            color: T.accent,
          }}
        >
          {s.bigNumber}
        </span>
        <span
          style={{
            fontSize: 68,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            color: T.text,
          }}
        >
          {s.bigUnit}
        </span>
      </div>

      <div style={{ fontSize: 36, fontWeight: 600, color: T.muted, marginTop: 18 }}>
        {s.bigSub}
      </div>

      {s.barFilled && s.barTotal ? (
        <div style={{ display: "flex", gap: 10, marginTop: 34 }}>
          {Array.from({ length: s.barTotal }).map((_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: 20,
                borderRadius: 10,
                background: i < s.barFilled! ? T.tangerine : "#D9E9F7",
              }}
            />
          ))}
        </div>
      ) : null}
    </GlassCard>

    <div
      style={{
        fontSize: 36,
        lineHeight: 1.38,
        fontWeight: 700,
        color: T.text,
        maxWidth: 780,
        borderLeft: `6px solid ${T.accent}`,
        paddingLeft: 26,
      }}
    >
      {s.takeaway}
    </div>
  </div>
);

const DalilView: React.FC<{ s: Extract<OaseV2SlideDef, { kind: "dalil" }> }> = ({ s }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
    <div>
      <div
        style={{
          fontSize: 24,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: T.accent,
          marginBottom: 24,
        }}
      >
        {s.source}
      </div>

      {/* Kaligrafi Arab luas dan lapang di zona langit atas */}
      <div
        dir="rtl"
        style={{
          fontFamily: arabicFont,
          fontSize: 64,
          lineHeight: 1.65,
          fontWeight: 700,
          color: T.text,
          textAlign: "right",
          marginBottom: 30,
        }}
      >
        {s.arabic}
      </div>

      {/* Terjemahan dalam kartu frosted minimalis tanpa clutter ikon */}
      <GlassCard
        padding="34px 40px"
        radius={32}
        style={{
          background: "rgba(255, 255, 255, 0.82)",
          borderLeft: `8px solid ${T.accent}`,
        }}
      >
        <div style={{ fontSize: 33, lineHeight: 1.48, fontWeight: 600, color: T.text }}>
          {s.quote}
        </div>
      </GlassCard>
    </div>

    {/* Refleksi diletakkan di kiri agar Mushaf & rehal di kanan-bawah tetap terbuka penuh */}
    <div
      style={{
        maxWidth: s.reflectionMaxWidth ?? 480,
        paddingBottom: 26,
      }}
    >
      <div
        style={{
          width: 64,
          height: 6,
          borderRadius: 3,
          background: T.tangerine,
          marginBottom: 20,
        }}
      />
      <div
        style={{
          fontSize: 38,
          lineHeight: 1.32,
          fontWeight: 800,
          letterSpacing: "-0.02em",
          color: T.text,
        }}
      >
        {s.reflection.split("\n").map((line, i) => (
          <React.Fragment key={i}>
            {i > 0 ? <br /> : null}
            {i > 0 ? <span style={{ color: T.accent }}>{line}</span> : line}
          </React.Fragment>
        ))}
      </div>
    </div>
  </div>
);

const PairView: React.FC<{ s: Extract<OaseV2SlideDef, { kind: "pair" }> }> = ({ s }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
    <OaseV2Headline size={86}>{renderOaseV2Rich(s.headline)}</OaseV2Headline>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
      {s.items.map((item, idx) => (
        <GlassCard
          key={item.title}
          padding="42px 34px"
          radius={36}
          style={{
            background: "rgba(255, 255, 255, 0.88)",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 22,
          }}
        >
          <IconBadge icon={item.icon} size={86} warm={idx === 1} />
          <div style={{ fontSize: 44, fontWeight: 800, color: T.text, lineHeight: 1.12, letterSpacing: "-0.02em" }}>
            {item.title}
          </div>
          <div style={{ fontSize: 28, fontWeight: 500, color: T.muted, lineHeight: 1.38 }}>
            {item.sub}
          </div>
        </GlassCard>
      ))}
    </div>

    <div
      style={{
        borderLeft: `6px solid ${T.accent}`,
        paddingLeft: 28,
        maxWidth: 800,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div style={{ fontSize: 33, fontWeight: 700, color: T.text, lineHeight: 1.4 }}>
        {s.reflection}
      </div>
      <div style={{ fontSize: 24, fontWeight: 800, color: T.accent, letterSpacing: "0.04em" }}>
        — {s.source}
      </div>
    </div>
  </div>
);

const ReflectionView: React.FC<{ s: Extract<OaseV2SlideDef, { kind: "reflection" }> }> = ({ s }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
    <div>
      <OaseV2Headline size={82}>{renderOaseV2Rich(s.headline)}</OaseV2Headline>
      <div style={{ height: 38 }} />

      <GlassCard padding="12px 38px" radius={34} style={{ background: "rgba(255, 255, 255, 0.84)" }}>
        {s.questions.map((q, idx) => (
          <div
            key={q.bold}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              padding: "24px 0",
              borderBottom: idx < s.questions.length - 1 ? `2px solid ${T.line}` : "none",
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                background: idx === 0 ? T.accent : T.tangerine,
                color: idx === 0 ? "#FFFFFF" : T.text,
                fontSize: 26,
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              0{idx + 1}
            </div>
            <div style={{ fontSize: 36, fontWeight: 600, color: T.text, lineHeight: 1.28 }}>
              <strong style={{ fontWeight: 800, color: T.accent }}>{q.bold}</strong> {q.rest}
            </div>
          </div>
        ))}
        <div
          style={{
            paddingBottom: 14,
            fontSize: 22,
            fontWeight: 700,
            color: T.muted,
            textAlign: "right",
          }}
        >
          — {s.source}
        </div>
      </GlassCard>
    </div>

    {/* Punchline diletakkan di kiri agar figur santri berdoa di kanan-bawah tetap terbuka penuh */}
    <div
      style={{
        maxWidth: s.punchMaxWidth ?? 520,
        padding: "28px 34px",
        borderRadius: 30,
        background: T.text,
        boxShadow: "0 18px 40px rgba(14, 27, 61, 0.16)",
      }}
    >
      <div style={{ fontSize: 26, fontWeight: 600, color: "#B9D5F2", marginBottom: 6 }}>
        {s.punchLead}
      </div>
      <div
        style={{
          fontSize: 48,
          fontWeight: 800,
          color: T.tangerineSoft,
          letterSpacing: "-0.025em",
          lineHeight: 1.12,
        }}
      >
        {s.punchQuote}
      </div>
    </div>
  </div>
);

const ChecklistView: React.FC<{ s: Extract<OaseV2SlideDef, { kind: "checklist" }> }> = ({ s }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
    <div>
      <OaseV2Headline size={88}>{renderOaseV2Rich(s.headline)}</OaseV2Headline>
      {s.subtitle ? (
        <div style={{ fontSize: 34, fontWeight: 500, color: T.muted, marginTop: 14 }}>
          {s.subtitle}
        </div>
      ) : null}
    </div>

    <GlassCard padding="10px 38px" radius={36} style={{ background: "rgba(255, 255, 255, 0.90)" }}>
      {s.items.map((item, idx) => (
        <div
          key={item}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            padding: "21px 0",
            borderBottom: idx < s.items.length - 1 ? `2px solid ${T.line}` : "none",
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              background: idx === s.items.length - 1 ? T.tangerine : T.accent,
              color: idx === s.items.length - 1 ? T.text : "#FFFFFF",
              fontSize: 24,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {idx + 1}
          </div>
          <div style={{ fontSize: 31, fontWeight: 600, color: T.text, lineHeight: 1.3 }}>
            {item}
          </div>
        </div>
      ))}
    </GlassCard>

    {s.footerQuote ? (
      <div style={{ fontSize: 25, lineHeight: 1.42, fontWeight: 500, color: T.muted, maxWidth: 820 }}>
        {s.footerQuote}{" "}
        {s.footerSource ? <strong style={{ color: T.accent }}>({s.footerSource})</strong> : null}
      </div>
    ) : null}
  </div>
);

const CtaView: React.FC<{ s: Extract<OaseV2SlideDef, { kind: "cta" }> }> = ({ s }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
    <div>
      <OaseV2Headline size={96}>{renderOaseV2Rich(s.headline)}</OaseV2Headline>

      <div style={{ height: 42 }} />

      {/* 3 Pengingat bersih di kiri — tanpa kotak berat agar kubah masjid putih tetap agung */}
      <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 650 }}>
        {s.reminders.map((r, idx) => (
          <div key={r.bold} style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <IconBadge icon={r.icon} size={58} warm={idx === 2} />
            <div style={{ fontSize: 34, fontWeight: 600, color: T.text, lineHeight: 1.2, whiteSpace: "nowrap" }}>
              <strong style={{ fontWeight: 800, color: T.accent }}>{r.bold}</strong> {r.rest}
            </div>
          </div>
        ))}
        {s.source ? (
          <div style={{ fontSize: 24, fontWeight: 700, color: T.muted, paddingLeft: 78 }}>
            — {s.source}
          </div>
        ) : null}
      </div>

      <div style={{ height: 46 }} />

      {/* Tombol CTA gaya editorial Membera */}
      <div style={{ display: "flex", gap: 20 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: "22px 38px",
            borderRadius: 60,
            background: T.chipBg,
            color: T.chipText,
            fontSize: 36,
            fontWeight: 800,
            boxShadow: "0 14px 32px rgba(247, 148, 32, 0.28)",
          }}
        >
          <Bookmark size={36} strokeWidth={2.6} />
          {s.ctaPrimary}
        </div>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: "22px 38px",
            borderRadius: 60,
            background: "rgba(255, 255, 255, 0.84)",
            border: `3.5px solid ${T.text}`,
            color: T.text,
            fontSize: 36,
            fontWeight: 800,
          }}
        >
          <Send size={34} strokeWidth={2.5} />
          {s.ctaSecondary}
        </div>
      </div>
    </div>

    {/* Logo resmi Oase Ilmu + kontak ringkas di bawah */}
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Img
        src={staticFile(T.logo)}
        style={{ height: 92, alignSelf: "flex-start", objectFit: "contain" }}
      />
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 28,
          padding: "14px 26px",
          borderRadius: 999,
          background: "rgba(255, 255, 255, 0.86)",
          border: `2px solid ${T.line}`,
          color: T.text,
          fontSize: 21,
          fontWeight: 700,
          alignSelf: "flex-start",
        }}
      >
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <Globe size={20} strokeWidth={2.4} color={T.accent} /> {OASEV2_BRAND.contact.website}
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <Instagram size={20} strokeWidth={2.4} color={T.accent} /> {OASEV2_BRAND.contact.instagram}
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <Phone size={20} strokeWidth={2.4} color={T.accent} /> {OASEV2_BRAND.contact.whatsapp}
        </span>
      </div>
    </div>
  </div>
);

/* ---------- Komponen Utama ---------- */

export type OaseV2CarouselSlideProps = {
  carouselId: string;
  index: number;
};

export const OaseV2CarouselSlide: React.FC<OaseV2CarouselSlideProps> = ({ carouselId, index }) => {
  const def = OASEV2_CAROUSELS.find((c) => c.id === carouselId);
  if (!def) throw new Error(`Carousel oasev2 tidak dikenal: ${carouselId}`);
  const slide = def.slides[index - 1];
  if (!slide) throw new Error(`Slide ${index} tidak ada pada ${carouselId}`);
  const total = def.slides.length;

  return (
    <OaseV2Frame index={index} total={total} showHint={index < total} bg={slide.bg}>
      {slide.kind === "cover" ? <CoverView s={slide} /> : null}
      {slide.kind === "steps" ? <StepsView s={slide} /> : null}
      {slide.kind === "stat" ? <StatView s={slide} /> : null}
      {slide.kind === "dalil" ? <DalilView s={slide} /> : null}
      {slide.kind === "pair" ? <PairView s={slide} /> : null}
      {slide.kind === "reflection" ? <ReflectionView s={slide} /> : null}
      {slide.kind === "checklist" ? <ChecklistView s={slide} /> : null}
      {slide.kind === "cta" ? <CtaView s={slide} /> : null}
    </OaseV2Frame>
  );
};
