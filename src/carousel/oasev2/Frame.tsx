import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Poppins";
import { ArrowRight } from "lucide-react";
import { OASEV2_SKY_JUZ, OASEV2_SLIDE, type OaseV2Theme } from "../../design-system/brand-oasev2";
import { OaseV2Background, type OaseV2BgId } from "./backgrounds";

const { fontFamily } = loadFont("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

/** Penekanan kata kunci: Royal Cobalt tegas & bersih tanpa kotak stabilo penuh. */
export const OaseV2Em: React.FC<{ t?: OaseV2Theme; children: React.ReactNode }> = ({
  t = OASEV2_SKY_JUZ,
  children,
}) => <span style={{ color: t.accent }}>{children}</span>;

/** Render teks dengan penanda **kata kunci** dan "\n" untuk baris baru. */
export const renderOaseV2Rich = (text: string, t: OaseV2Theme = OASEV2_SKY_JUZ): React.ReactNode =>
  text.split("\n").map((line, li) => (
    <React.Fragment key={li}>
      {li > 0 ? <br /> : null}
      {line.split("**").map((part, i) => (i % 2 === 1 ? <OaseV2Em key={i} t={t}>{part}</OaseV2Em> : part))}
    </React.Fragment>
  ));

export const OaseV2Headline: React.FC<{
  t?: OaseV2Theme;
  size?: number;
  children: React.ReactNode;
}> = ({ t = OASEV2_SKY_JUZ, size = 108, children }) => (
  <div
    style={{
      fontSize: size,
      fontWeight: 800,
      lineHeight: 1.06,
      letterSpacing: "-0.035em",
      color: t.text,
    }}
  >
    {children}
  </div>
);

export const OaseV2Body: React.FC<{
  t?: OaseV2Theme;
  children: React.ReactNode;
}> = ({ t = OASEV2_SKY_JUZ, children }) => (
  <div
    style={{
      fontSize: 42,
      lineHeight: 1.38,
      fontWeight: 500,
      color: t.muted,
      maxWidth: 780,
    }}
  >
    {children}
  </div>
);

export const OaseV2Frame: React.FC<{
  t?: OaseV2Theme;
  index: number;
  total: number;
  showHint?: boolean;
  bg?: OaseV2BgId;
  children: React.ReactNode;
}> = ({ t = OASEV2_SKY_JUZ, index, total, showHint = true, bg = "sky-oase-horizon", children }) => (
  <AbsoluteFill style={{ background: t.bg, fontFamily, color: t.text }}>
    <OaseV2Background id={bg} index={index} />
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 10,
        padding: `76px ${OASEV2_SLIDE.pad}px 72px`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header minimalis (setara Membera: mark bersih tanpa kotak/pill ramai) */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Img src={staticFile(t.mark)} style={{ height: 62, objectFit: "contain" }} />
        <div
          style={{
            fontSize: 30,
            fontWeight: 700,
            color: t.muted,
            letterSpacing: "0.05em",
          }}
        >
          {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>
      </div>

      {/* Konten utama */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", paddingTop: 56, paddingBottom: 30 }}>
        {children}
      </div>

      {/* Footer minimalis */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {total <= 10 ? (
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            {Array.from({ length: total }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: i + 1 === index ? 52 : 15,
                  height: 15,
                  borderRadius: 8,
                  background: i + 1 === index ? t.accent : t.dim,
                }}
              />
            ))}
          </div>
        ) : (
          <div style={{ width: 260, height: 14, borderRadius: 7, background: t.dim, overflow: "hidden" }}>
            <div
              style={{
                width: `${Math.max(8, Math.min(100, (index / total) * 100))}%`,
                height: "100%",
                borderRadius: 7,
                background: t.accent,
              }}
            />
          </div>
        )}

        {showHint ? (
          <div style={{ display: "flex", alignItems: "center", gap: 12, color: t.muted }}>
            <span style={{ fontSize: 30, fontWeight: 700 }}>Geser</span>
            <ArrowRight size={36} strokeWidth={2.6} />
          </div>
        ) : null}
      </div>
    </div>
  </AbsoluteFill>
);
