import React from "react";
import { AbsoluteFill } from "remotion";
import { ArrowRight } from "lucide-react";
import { OASEV2_OASE_PILL as T } from "../../design-system/brand-oasev2";
import { OASEV2_DARK_BACKGROUNDS, OaseV2DarkBackground, type OaseV2DarkBgId } from "./backgrounds-dark";
import { OaseV2DarkBody, OaseV2DarkFrame, OaseV2DarkHeadline, renderOaseV2DarkRich } from "./FrameDark";

export type OaseV2DarkBgCatalogProps = {
  bg: OaseV2DarkBgId;
  variant: "preview" | "polos";
};

export const OaseV2DarkBgCatalogSlide: React.FC<OaseV2DarkBgCatalogProps> = ({ bg, variant }) => {
  const meta = OASEV2_DARK_BACKGROUNDS.find((item) => item.id === bg);
  if (!meta) throw new Error(`Background gelap oasev2 tidak dikenal: ${bg}`);
  const idx = Number(meta.code);

  if (variant === "polos") {
    return (
      <AbsoluteFill style={{ background: T.bg }}>
        <OaseV2DarkBackground id={bg} />
      </AbsoluteFill>
    );
  }

  return (
    <OaseV2DarkFrame index={idx} total={OASEV2_DARK_BACKGROUNDS.length} showHint bg={bg}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        {/* Tipografi editorial gelap Oase Pill */}
        <div style={{ paddingTop: 26 }}>
          <OaseV2DarkHeadline size={108}>{renderOaseV2DarkRich(meta.sampleHeadline)}</OaseV2DarkHeadline>
          <div style={{ height: 34 }} />
          <OaseV2DarkBody>{meta.sampleBody}</OaseV2DarkBody>
          <div style={{ height: 48 }} />
          <div
            style={{
              width: 110,
              height: 110,
              borderRadius: 55,
              background: T.chipBg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 16px 36px rgba(255, 166, 48, 0.32)",
            }}
          >
            <ArrowRight size={54} color={T.chipText} strokeWidth={2.8} />
          </div>
        </div>

        {/* Kartu spesimen putih bersih khas Oase Pill (*inverted contrast pill*) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            padding: "20px 28px",
            borderRadius: 24,
            background: T.surfaceGlass,
            border: `2px solid ${T.cardLine}`,
            boxShadow: T.cardShadow,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: T.cardText, letterSpacing: "-0.015em" }}>
              {meta.code} · {meta.name}
            </div>
            <div style={{ fontSize: 21, fontWeight: 500, color: T.cardMuted }}>
              {meta.family} — id: {meta.id}
            </div>
          </div>
          <div
            style={{
              fontSize: 18,
              fontWeight: 800,
              color: "#FFFFFF",
              background: "#233585",
              padding: "8px 16px",
              borderRadius: 999,
              fontFamily: "monospace",
              letterSpacing: "0.05em",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            OASE PILL
          </div>
        </div>
      </div>
    </OaseV2DarkFrame>
  );
};
