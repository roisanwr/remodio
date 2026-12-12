import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Poppins";
import { ArrowRight } from "lucide-react";
import { OASEV2_OASE_PILL as T, OASEV2_SLIDE } from "../../design-system/brand-oasev2";
import { OaseV2DarkBackground, type OaseV2DarkBgId } from "./backgrounds-dark";

const { fontFamily } = loadFont("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

/** Penekanan kata kunci mode gelap Oase Pill: Tangerine-Gold hangat bercahaya. */
export const OaseV2DarkEm: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ color: T.accent }}>{children}</span>
);

export const renderOaseV2DarkRich = (text: string): React.ReactNode =>
  text.split("\n").map((line, li) => (
    <React.Fragment key={li}>
      {li > 0 ? <br /> : null}
      {line.split("**").map((part, i) => (i % 2 === 1 ? <OaseV2DarkEm key={i}>{part}</OaseV2DarkEm> : part))}
    </React.Fragment>
  ));

export const OaseV2DarkHeadline: React.FC<{
  size?: number;
  children: React.ReactNode;
}> = ({ size = 108, children }) => (
  <div
    style={{
      fontSize: size,
      fontWeight: 800,
      lineHeight: 1.06,
      letterSpacing: "-0.035em",
      color: T.text,
    }}
  >
    {children}
  </div>
);

export const OaseV2DarkBody: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => (
  <div
    style={{
      fontSize: 42,
      lineHeight: 1.38,
      fontWeight: 500,
      color: T.muted,
      maxWidth: 780,
    }}
  >
    {children}
  </div>
);

export const OaseV2DarkFrame: React.FC<{
  index: number;
  total: number;
  showHint?: boolean;
  bg?: OaseV2DarkBgId;
  children: React.ReactNode;
}> = ({ index, total, showHint = true, bg = "dark-oase-horizon", children }) => (
  <AbsoluteFill style={{ background: T.bg, fontFamily, color: T.text }}>
    <OaseV2DarkBackground id={bg} />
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
      {/* Header minimalis Oase Pill: mark dalam pil putih rapi khas Oase Pill + nomor bersih */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: 22,
            background: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 10px 26px rgba(7, 13, 42, 0.32)",
          }}
        >
          <Img src={staticFile(T.mark)} style={{ width: 46, height: 46, objectFit: "contain" }} />
        </div>
        <div
          style={{
            fontSize: 30,
            fontWeight: 700,
            color: T.muted,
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
                  background: i + 1 === index ? T.accent : T.dim,
                }}
              />
            ))}
          </div>
        ) : (
          <div style={{ width: 260, height: 14, borderRadius: 7, background: T.dim, overflow: "hidden" }}>
            <div
              style={{
                width: `${Math.max(8, Math.min(100, (index / total) * 100))}%`,
                height: "100%",
                borderRadius: 7,
                background: T.accent,
              }}
            />
          </div>
        )}

        {showHint ? (
          <div style={{ display: "flex", alignItems: "center", gap: 12, color: T.muted }}>
            <span style={{ fontSize: 30, fontWeight: 700 }}>Geser</span>
            <ArrowRight size={36} strokeWidth={2.6} />
          </div>
        ) : null}
      </div>
    </div>
  </AbsoluteFill>
);
