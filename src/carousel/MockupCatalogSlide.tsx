import React from "react";
import { AbsoluteFill } from "remotion";
import { Em, Frame, Headline } from "./Slide";
import { DeviceMockup, MOCKUP_PRESETS, type MockupPresetId } from "./mockups";
import { THEMES, type CarouselTheme } from "./theme";

export type MockupCatalogProps = {
  preset: MockupPresetId;
  variant: "preview" | "transparan";
};

const renderRich = (t: CarouselTheme, text: string): React.ReactNode =>
  text.split("\n").map((line, li) => (
    <React.Fragment key={li}>
      {li > 0 ? <br /> : null}
      {line.split("**").map((part, i) => (i % 2 === 1 ? <Em key={i} t={t}>{part}</Em> : part))}
    </React.Fragment>
  ));

export const MockupCatalogSlide: React.FC<MockupCatalogProps> = ({ preset, variant }) => {
  const t = THEMES.gelap;
  const meta = MOCKUP_PRESETS.find((item) => item.id === preset);
  if (!meta) throw new Error(`Mockup preset tidak dikenal: ${preset}`);
  const idx = Number(meta.code);

  if (variant === "transparan") {
    return (
      <AbsoluteFill style={{ background: "transparent" }}>
        <DeviceMockup
          preset={preset}
          screen={{ type: "placeholder", label: "LAYAR UTAMA" }}
          secondaryScreen={{ type: "placeholder", label: "LAYAR 2" }}
          tertiaryScreen={{ type: "placeholder", label: "LAYAR 3" }}
        />
      </AbsoluteFill>
    );
  }

  return (
    <Frame
      t={t}
      index={idx}
      total={MOCKUP_PRESETS.length}
      showHint
      bg={meta.sampleBg}
      overlay={
        <>
          <DeviceMockup preset={preset} />
          {/* Gradasi halus di tepi paling bawah agar footer & label selalu terbaca jelas */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 230,
              background: "linear-gradient(180deg, rgba(6,32,30,0) 0%, rgba(6,32,30,0.88) 78%, rgba(6,32,30,0.96) 100%)",
              pointerEvents: "none",
            }}
          />
        </>
      }
    >
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ paddingTop: 4 }}>
          <Headline t={t} size={102}>{renderRich(t, meta.sampleHeadline)}</Headline>
        </div>

        {/* Badge katalog ringkas di bawah tanpa menutup area utama mockup */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "14px 22px",
            borderRadius: 16,
            background: "rgba(6, 32, 30, 0.84)",
            border: `2px solid ${t.line}`,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <div style={{ fontSize: 25, fontWeight: 800, color: t.text }}>
              {meta.code} · {meta.name}
            </div>
            <div style={{ fontSize: 20, fontWeight: 500, color: t.muted }}>
              {meta.family} — id: {meta.id}
            </div>
          </div>
          <div
            style={{
              fontSize: 18,
              fontWeight: 800,
              color: t.chipText,
              background: t.chipBg,
              padding: "6px 14px",
              borderRadius: 99,
            }}
          >
            {meta.devices}
          </div>
        </div>
      </div>
    </Frame>
  );
};
