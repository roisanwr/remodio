import React from "react";
import { AbsoluteFill } from "remotion";
import { ArrowRight } from "lucide-react";
import { OASEV2_SKY_JUZ as T } from "../../design-system/brand-oasev2";
import { OASEV2_BACKGROUNDS, OaseV2Background, type OaseV2BgId } from "./backgrounds";
import { OaseV2Body, OaseV2Frame, OaseV2Headline, renderOaseV2Rich } from "./Frame";

export type OaseV2BgCatalogProps = {
  bg: OaseV2BgId;
  variant: "preview" | "polos";
};

export const OaseV2BgCatalogSlide: React.FC<OaseV2BgCatalogProps> = ({ bg, variant }) => {
  const meta = OASEV2_BACKGROUNDS.find((item) => item.id === bg);
  if (!meta) throw new Error(`Background oasev2 tidak dikenal: ${bg}`);
  const idx = Number(meta.code);

  if (variant === "polos") {
    return (
      <AbsoluteFill style={{ background: T.bg }}>
        <OaseV2Background id={bg} index={idx} />
      </AbsoluteFill>
    );
  }

  return (
    <OaseV2Frame index={idx} total={OASEV2_BACKGROUNDS.length} showHint bg={bg}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        {/* Area contoh tipografi editorial Oase v2 */}
        <div style={{ paddingTop: 26 }}>
          <OaseV2Headline size={108}>{renderOaseV2Rich(meta.sampleHeadline)}</OaseV2Headline>
          <div style={{ height: 34 }} />
          <OaseV2Body>{meta.sampleBody}</OaseV2Body>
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
              boxShadow: "0 14px 32px rgba(247, 148, 32, 0.28)",
            }}
          >
            <ArrowRight size={54} color={T.chipText} strokeWidth={2.8} />
          </div>
        </div>

        {/* Kartu label spesimen katalog di bagian bawah (frosted light glass) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 28px",
            borderRadius: 22,
            background: "rgba(255, 255, 255, 0.84)",
            border: `2px solid ${T.line}`,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: T.text, letterSpacing: "-0.015em" }}>
              {meta.code} · {meta.name}
            </div>
            <div style={{ fontSize: 21, fontWeight: 500, color: T.muted }}>
              {meta.family} — id: {meta.id}
            </div>
          </div>
          <div
            style={{
              fontSize: 19,
              fontWeight: 800,
              color: T.accent,
              fontFamily: "monospace",
              letterSpacing: "0.05em",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            SKY JUZ
          </div>
        </div>
      </div>
    </OaseV2Frame>
  );
};
