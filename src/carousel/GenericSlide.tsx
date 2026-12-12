import React from "react";
import { Img, staticFile } from "remotion";
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  CirclePlus,
  ClipboardList,
  Dumbbell,
  Hourglass,
  Layers,
  ListChecks,
  MessagesSquare,
  Palette,
  QrCode,
  Repeat,
  ScanLine,
  Send,
  Shapes,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Store,
  Timer,
  UserCheck,
  UserCog,
  Users,
  Zap,
  History,
  type LucideIcon,
} from "lucide-react";
import { Body, Em, Frame, Headline, IconCircle, Pill } from "./Slide";
import { CAROUSELS, type IconName, type SlideDef } from "./content";
import { DeviceMockup } from "./mockups";
import { THEMES, type CarouselMode, type CarouselTheme } from "./theme";

const ICONS: Record<IconName, LucideIcon> = {
  Smartphone, ScanLine, UserCheck, History, Layers, Hourglass, Timer, MessagesSquare,
  QrCode, Dumbbell, ClipboardList, ListChecks, SlidersHorizontal, UserCog, ShieldCheck,
  Palette, Shapes, Users, BadgeCheck, Repeat, CirclePlus, Store,
};

/** "kata **kunci** lain" -> teks biasa + <Em>, "\n" jadi <br/>. */
const rich = (t: CarouselTheme, s: string): React.ReactNode =>
  s.split("\n").map((line, li) => (
    <React.Fragment key={li}>
      {li > 0 ? <br /> : null}
      {line.split("**").map((part, i) => (i % 2 === 1 ? <Em key={i} t={t}>{part}</Em> : part))}
    </React.Fragment>
  ));

const sizeFor = (h: string, big: number, small: number) => (h.replace(/\*\*/g, "").length > 38 ? small : big);

const Cover: React.FC<{ t: CarouselTheme; s: Extract<SlideDef, { kind: "cover" }> }> = ({ t, s }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
    <Headline t={t} size={sizeFor(s.h, 130, 108)}>{rich(t, s.h)}</Headline>
    <div style={{ height: 52 }} />
    <Body t={t}>{s.sub}</Body>
    <div style={{ height: 64 }} />
    <div
      style={{
        width: 132, height: 132, borderRadius: 66, background: t.chipBg,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}
    >
      <ArrowRight size={68} color={t.chipText} strokeWidth={2.8} />
    </div>
  </div>
);

const Point: React.FC<{ t: CarouselTheme; s: Extract<SlideDef, { kind: "point" }> }> = ({ t, s }) => (
  <>
    <Headline t={t} size={sizeFor(s.h, 104, 92)}>{rich(t, s.h)}</Headline>
    {s.body ? (
      <>
        <div style={{ height: 36 }} />
        <Body t={t}>{s.body}</Body>
      </>
    ) : null}
    <div style={{ flex: 1, minHeight: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: "30px 0" }}>
      <div
        style={{
          position: "relative", height: "100%", maxHeight: 560, aspectRatio: "1 / 1",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `3px solid ${t.line}` }} />
        <div style={{ position: "absolute", inset: "11.5%", borderRadius: "50%", border: `3px solid ${t.line}`, background: t.card }} />
        <div
          style={{
            position: "relative", zIndex: 1, width: "48%", aspectRatio: "1 / 1", borderRadius: "50%",
            background: t.iconBg, display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          {React.createElement(ICONS[s.icon], { size: 130, color: t.iconFg, strokeWidth: 2.2 })}
        </div>
      </div>
    </div>
  </>
);

const Stat: React.FC<{ t: CarouselTheme; s: Extract<SlideDef, { kind: "stat" }> }> = ({ t, s }) => (
  <>
    <Headline t={t} size={sizeFor(s.h, 104, 92)}>{rich(t, s.h)}</Headline>
    {s.body ? (
      <>
        <div style={{ height: 36 }} />
        <Body t={t}>{s.body}</Body>
      </>
    ) : null}
    <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
      <div style={{ background: t.card, border: `3px solid ${t.line}`, borderRadius: 48, padding: "44px 56px", width: "100%" }}>
        {s.note ? (
          <div
            style={{
              display: "inline-flex", alignItems: "center", gap: 12, background: t.chipBg, color: t.chipText,
              fontSize: 34, fontWeight: 800, padding: "12px 26px", borderRadius: 40,
            }}
          >
            <Zap size={32} strokeWidth={2.6} /> {s.note}
          </div>
        ) : null}
        <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginTop: 20, whiteSpace: "nowrap" }}>
          <span style={{ fontSize: 190, fontWeight: 800, letterSpacing: "-0.04em", color: t.text }}>{s.value}</span>
          <span style={{ fontSize: 80, fontWeight: 700, color: t.muted }}>dari {s.of}</span>
        </div>
        <div style={{ fontSize: 48, fontWeight: 700, color: t.muted, marginBottom: 30 }}>{s.label}</div>
        <div style={{ display: "flex", gap: 10 }}>
          {Array.from({ length: s.of }).map((_, i) => (
            <div key={i} style={{ flex: 1, height: 26, borderRadius: 13, background: i < s.value ? t.iconBg : t.dim }} />
          ))}
        </div>
      </div>
    </div>
  </>
);

const List: React.FC<{ t: CarouselTheme; s: Extract<SlideDef, { kind: "list" }> }> = ({ t, s }) => (
  <>
    <Headline t={t}>{rich(t, s.h)}</Headline>
    <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
      <div style={{ background: t.card, border: `3px solid ${t.line}`, borderRadius: 48, padding: "10px 48px", width: "100%" }}>
        {s.items.map((it, i) => (
          <div
            key={i}
            style={{
              display: "flex", alignItems: "center", gap: 30, padding: "44px 0",
              borderBottom: i === s.items.length - 1 ? "none" : `3px solid ${t.line}`,
            }}
          >
            <IconCircle t={t} Icon={ICONS[it.icon]} size={96} />
            <div style={{ fontSize: 44, fontWeight: 700, color: t.text, lineHeight: 1.15 }}>{it.label}</div>
          </div>
        ))}
      </div>
    </div>
  </>
);

const Cta: React.FC<{ t: CarouselTheme; s: Extract<SlideDef, { kind: "cta" }> }> = ({ t, s }) => (
  <>
    <Headline t={t} size={112}>{rich(t, s.h)}</Headline>
    <div style={{ height: 50 }} />
    <Body t={t}>{s.body}</Body>
    <div style={{ height: 44 }} />
    <div style={{ display: "flex", gap: 24 }}>
      <Pill t={t} Icon={Bookmark} label="Save" fill />
      <Pill t={t} Icon={Send} label="DM kami" />
    </div>
    <div style={{ flex: 1, display: "flex", alignItems: "flex-end", paddingBottom: 36 }}>
      <Img src={staticFile(t.logo)} style={{ height: 132 }} />
    </div>
  </>
);

export type GenericProps = { carousel: string; index: number; mode: CarouselMode };

export const GenericSlide: React.FC<GenericProps> = ({ carousel, index, mode }) => {
  const t = THEMES[mode];
  const def = CAROUSELS.find((c) => c.id === carousel);
  if (!def) throw new Error(`Carousel tidak dikenal: ${carousel}`);
  const s = def.slides[index - 1];
  const total = def.slides.length;
  const mockupOverlay =
    s.kind === "mockup" ? (
      <DeviceMockup
        preset={s.mockup}
        screen={s.screen}
        secondaryScreen={s.secondaryScreen}
        tertiaryScreen={s.tertiaryScreen}
      />
    ) : undefined;

  return (
    <Frame t={t} index={index} total={total} showHint={index < total} bg={s.bg ?? def.bg} overlay={mockupOverlay}>
      {s.kind === "cover" ? <Cover t={t} s={s} /> : null}
      {s.kind === "point" ? <Point t={t} s={s} /> : null}
      {s.kind === "stat" ? <Stat t={t} s={s} /> : null}
      {s.kind === "list" ? <List t={t} s={s} /> : null}
      {s.kind === "mockup" ? (
        <div>
          <Headline t={t} size={sizeFor(s.h, 102, 90)}>{rich(t, s.h)}</Headline>
          {s.body ? (
            <>
              <div style={{ height: 28 }} />
              <Body t={t}>{s.body}</Body>
            </>
          ) : null}
        </div>
      ) : null}
      {s.kind === "cta" ? <Cta t={t} s={s} /> : null}
    </Frame>
  );
};
