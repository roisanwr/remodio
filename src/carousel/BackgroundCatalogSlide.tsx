import React from "react";
import { AbsoluteFill } from "remotion";
import { ArrowRight } from "lucide-react";
import { Body, Em, Frame, Headline } from "./Slide";
import { CarouselBackground, DARK_BACKGROUNDS, type DarkBackgroundId } from "./backgrounds";
import { THEMES, type CarouselTheme } from "./theme";

export type BackgroundCatalogProps = {
  bg: DarkBackgroundId;
  variant: "preview" | "polos";
};

const renderRich = (t: CarouselTheme, text: string): React.ReactNode =>
  text.split("\n").map((line, li) => (
    <React.Fragment key={li}>
      {li > 0 ? <br /> : null}
      {line.split("**").map((part, i) => (i % 2 === 1 ? <Em key={i} t={t}>{part}</Em> : part))}
    </React.Fragment>
  ));

export const BackgroundCatalogSlide: React.FC<BackgroundCatalogProps> = ({ bg, variant }) => {
  const t = THEMES.gelap;
  const meta = DARK_BACKGROUNDS.find((item) => item.id === bg);
  if (!meta) throw new Error(`Background tidak dikenal: ${bg}`);
  const idx = Number(meta.code);

  if (variant === "polos") {
    return (
      <AbsoluteFill style={{ background: t.bg }}>
        <CarouselBackground id={bg} t={t} index={idx} />
      </AbsoluteFill>
    );
  }

  return (
    <Frame t={t} index={idx} total={DARK_BACKGROUNDS.length} showHint bg={bg}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        {/* Area konten contoh (authentic Membera cover typography) */}
        <div style={{ paddingTop: 28 }}>
          <Headline t={t} size={112}>{renderRich(t, meta.sampleHeadline)}</Headline>
          <div style={{ height: 34 }} />
          <Body t={t}>{meta.sampleBody}</Body>
          <div style={{ height: 48 }} />
          <div
            style={{
              width: 110,
              height: 110,
              borderRadius: 55,
              background: t.chipBg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ArrowRight size={56} color={t.chipText} strokeWidth={2.8} />
          </div>
        </div>

        {/* Label katalog spesimen di bawah agar tidak mengganggu komposisi atas */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 28px",
            borderRadius: 20,
            background: "rgba(6, 32, 30, 0.78)",
            border: `2px solid ${t.line}`,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: t.text, letterSpacing: "-0.01em" }}>
              {meta.code} · {meta.name}
            </div>
            <div style={{ fontSize: 22, fontWeight: 500, color: t.muted }}>
              {meta.family} — id: {meta.id}
            </div>
          </div>
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: t.accent,
              fontFamily: "monospace",
              letterSpacing: "0.04em",
            }}
          >
            DARK
          </div>
        </div>
      </div>
    </Frame>
  );
};
