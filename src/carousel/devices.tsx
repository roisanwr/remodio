import React from "react";
import { Img, staticFile } from "remotion";
import { MEMBERA } from "../design-system/brand-membera";
import { ScreenContent, type ScreenSpec, type ScreenUiPreset } from "./screens";

const GLASS_SHEEN: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  background:
    "linear-gradient(122deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.025) 32%, transparent 48%, rgba(13,208,142,0.03) 100%)",
  pointerEvents: "none",
};

/** 1. Flagship Dark Titanium Smartphone */
export const PhoneFrame: React.FC<{
  width?: number;
  screen?: ScreenSpec;
  defaultUi?: ScreenUiPreset;
  rimAccent?: "emerald" | "amber" | "neutral";
}> = ({ width = 340, screen, defaultUi = "qr-pass", rimAccent = "emerald" }) => {
  const height = Math.round(width * 2.04);
  const outerR = Math.round(width * 0.145);
  const bezelPad = Math.max(9, Math.round(width * 0.036));
  const innerR = Math.max(20, outerR - bezelPad);
  const islandW = Math.round(width * 0.27);
  const islandH = Math.max(18, Math.round(width * 0.068));

  const rimGlow =
    rimAccent === "amber"
      ? "rgba(245,184,61,0.28)"
      : rimAccent === "emerald"
        ? "rgba(13,208,142,0.24)"
        : "rgba(255,255,255,0.16)";

  return (
    <div style={{ position: "relative", width, height, flexShrink: 0 }}>
      {/* Tombol samping kanan (power) & kiri (volume) */}
      <div
        style={{
          position: "absolute",
          right: -4,
          top: "27%",
          width: 4,
          height: "11%",
          borderRadius: "0 3px 3px 0",
          background: "#2A3937",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -4,
          top: "22%",
          width: 4,
          height: "8%",
          borderRadius: "3px 0 0 3px",
          background: "#2A3937",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -4,
          top: "32%",
          width: 4,
          height: "8%",
          borderRadius: "3px 0 0 3px",
          background: "#2A3937",
        }}
      />

      {/* Bodi titanium gelap */}
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: outerR,
          padding: 3,
          background: `linear-gradient(145deg, #435755 0%, #172322 36%, #091211 72%, #2B3E3C 100%)`,
          boxShadow: `0 36px 76px rgba(0, 8, 8, 0.78), 0 10px 24px rgba(0, 8, 8, 0.55), inset 0 1px 1.5px ${rimGlow}`,
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: outerR - 3,
            background: "#050A0A",
            padding: bezelPad,
            boxSizing: "border-box",
            position: "relative",
          }}
        >
          {/* Layar aktif */}
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: innerR,
              overflow: "hidden",
              position: "relative",
              background: "#051918",
            }}
          >
            <ScreenContent spec={screen} defaultUi={defaultUi} />
            <div style={GLASS_SHEEN} />

            {/* Dynamic Island */}
            <div
              style={{
                position: "absolute",
                top: Math.max(10, Math.round(width * 0.034)),
                left: "50%",
                transform: "translateX(-50%)",
                width: islandW,
                height: islandH,
                borderRadius: islandH / 2,
                background: "#050909",
                boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                paddingRight: Math.round(islandH * 0.32),
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  width: Math.round(islandH * 0.42),
                  height: Math.round(islandH * 0.42),
                  borderRadius: "50%",
                  background: "radial-gradient(circle, #183E3B 0%, #091514 70%)",
                }}
              />
            </div>

            {/* Home indicator bar tipis */}
            <div
              style={{
                position: "absolute",
                bottom: 8,
                left: "50%",
                transform: "translateX(-50%)",
                width: "34%",
                height: 4,
                borderRadius: 2,
                background: "rgba(247,243,232,0.28)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/** 2. Tangan Asli Memegang HP (Cutout Transparan Studio Gelap + Slot Layar Bebas) */
export const HandPhoneFrame: React.FC<{
  size?: number;
  mirror?: boolean;
  screen?: ScreenSpec;
  defaultUi?: ScreenUiPreset;
}> = ({ size = 860, mirror = false, screen, defaultUi = "qr-pass" }) => {
  // Koordinat terukur dari public/shared/mockups/hand-phone-dark.png (1024x1024):
  // Layar bersih di x=336..704 (368px), y=92..881 (789px) -> beri overlap 3px di balik bezel agar nol celah
  const radius = Math.round(size * 0.044);
  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        transform: mirror ? "scaleX(-1)" : undefined,
        filter: "drop-shadow(0 30px 44px rgba(0, 8, 8, 0.72))",
        flexShrink: 0,
      }}
    >
      {/* Layer belakang: konten layar aktif (di-unmirror saat tangan di-mirror agar teks tetap terbaca normal) */}
      <div
        style={{
          position: "absolute",
          left: "32.4%",
          top: "8.7%",
          width: "36.6%",
          height: "77.7%",
          borderRadius: radius,
          overflow: "hidden",
          background: "#051918",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            transform: mirror ? "scaleX(-1)" : undefined,
          }}
        >
          <ScreenContent spec={screen} defaultUi={defaultUi} />
        </div>
        <div style={GLASS_SHEEN} />
      </div>

      {/* Layer depan: foto cutout tangan & bezel HP transparan */}
      <Img
        src={staticFile("shared/mockups/hand-phone-dark.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "contain",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

/** 3. Dark Matte Pro Tablet (Landscape & Portrait) */
export const TabletFrame: React.FC<{
  width?: number;
  orientation?: "landscape" | "portrait";
  screen?: ScreenSpec;
  defaultUi?: ScreenUiPreset;
  rimAccent?: "emerald" | "amber" | "neutral";
}> = ({
  width = 720,
  orientation = "landscape",
  screen,
  defaultUi = "frontdesk-scan",
  rimAccent = "emerald",
}) => {
  const height = orientation === "landscape" ? Math.round(width * 0.7) : Math.round(width * 1.38);
  const outerR = Math.round(Math.min(width, height) * 0.068);
  const bezelPad = Math.max(14, Math.round(Math.min(width, height) * 0.036));
  const innerR = Math.max(12, outerR - bezelPad + 2);
  const rimGlow =
    rimAccent === "amber"
      ? "rgba(245,184,61,0.28)"
      : rimAccent === "emerald"
        ? "rgba(13,208,142,0.24)"
        : "rgba(255,255,255,0.16)";

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius: outerR,
        padding: 3.5,
        background: "linear-gradient(140deg, #425654 0%, #172322 38%, #091211 72%, #2B3F3D 100%)",
        boxShadow: `0 40px 84px rgba(0, 8, 8, 0.8), 0 12px 26px rgba(0, 8, 8, 0.56), inset 0 1px 1.5px ${rimGlow}`,
        boxSizing: "border-box",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: outerR - 3.5,
          background: "#050A0A",
          padding: bezelPad,
          boxSizing: "border-box",
          position: "relative",
        }}
      >
        {/* Kamera bezel depan halus */}
        <div
          style={{
            position: "absolute",
            top: orientation === "landscape" ? Math.round(bezelPad * 0.34) : Math.round(bezelPad * 0.34),
            left: "50%",
            transform: "translateX(-50%)",
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: "radial-gradient(circle, #1E4D49 0%, #091514 75%)",
          }}
        />
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: innerR,
            overflow: "hidden",
            position: "relative",
            background: "#051918",
          }}
        >
          <ScreenContent spec={screen} defaultUi={defaultUi} />
          <div style={GLASS_SHEEN} />
        </div>
      </div>
    </div>
  );
};

/** 4. Space-Black Pro Laptop (Display Lid + Precision CNC Deck Base) */
export const LaptopFrame: React.FC<{
  width?: number;
  screen?: ScreenSpec;
  defaultUi?: ScreenUiPreset;
  rimAccent?: "emerald" | "amber" | "neutral";
}> = ({ width = 840, screen, defaultUi = "owner-dashboard", rimAccent = "emerald" }) => {
  const lidW = Math.round(width * 0.835);
  const lidH = Math.round(lidW * 0.64);
  const bezelPad = Math.max(12, Math.round(lidW * 0.022));
  const lidR = Math.round(lidW * 0.032);
  const deckH = Math.max(22, Math.round(width * 0.032));
  const rimGlow =
    rimAccent === "amber"
      ? "rgba(245,184,61,0.34)"
      : rimAccent === "emerald"
        ? "rgba(13,208,142,0.26)"
        : "rgba(255,255,255,0.18)";

  return (
    <div
      style={{
        position: "relative",
        width,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        flexShrink: 0,
      }}
    >
      {/* Tutup layar (Display Lid) */}
      <div
        style={{
          width: lidW,
          height: lidH,
          borderRadius: `${lidR}px ${lidR}px 6px 6px`,
          padding: 3,
          background: "linear-gradient(145deg, #435755 0%, #192625 45%, #0A1312 100%)",
          boxShadow: `0 26px 64px rgba(0, 8, 8, 0.72), inset 0 1px 1.5px ${rimGlow}`,
          boxSizing: "border-box",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: `${lidR - 3}px ${lidR - 3}px 4px 4px`,
            background: "#050A0A",
            padding: `${bezelPad}px ${bezelPad}px ${Math.round(bezelPad * 1.15)}px`,
            boxSizing: "border-box",
            position: "relative",
          }}
        >
          {/* Layar aktif */}
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: Math.max(6, lidR - bezelPad),
              overflow: "hidden",
              position: "relative",
              background: "#051918",
            }}
          >
            <ScreenContent spec={screen} defaultUi={defaultUi} />
            <div style={GLASS_SHEEN} />

            {/* Notch kamera laptop tipis */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: Math.round(lidW * 0.14),
                height: Math.max(12, Math.round(bezelPad * 0.85)),
                borderRadius: "0 0 8px 8px",
                background: "#050A0A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#1B4642" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Bodi bawah CNC Unibody */}
      <div
        style={{
          width,
          height: deckH,
          marginTop: -2,
          borderRadius: "4px 4px 18px 18px",
          background:
            "linear-gradient(90deg, #162120 0%, #374947 8%, #22302E 22%, #192423 50%, #22302E 78%, #374947 92%, #131D1C 100%)",
          boxShadow: `0 24px 44px rgba(0, 6, 6, 0.85), inset 0 1.5px 1px ${rimGlow}, inset 0 -3px 6px rgba(0,0,0,0.65)`,
          position: "relative",
          zIndex: 3,
          display: "flex",
          justifyContent: "center",
        }}
      >
        {/* Cekungan ibu jari (thumb notch) */}
        <div
          style={{
            width: Math.round(width * 0.14),
            height: Math.round(deckH * 0.38),
            borderRadius: "0 0 10px 10px",
            background: "linear-gradient(180deg, #0D1615 0%, #1F2E2C 100%)",
            boxShadow: "inset 0 -1px 1px rgba(255,255,255,0.08)",
          }}
        />
      </div>

      {/* Kaki karet & bayangan dasar meja */}
      <div
        style={{
          width: "92%",
          height: 12,
          marginTop: -2,
          borderRadius: "50%",
          background: "radial-gradient(ellipse at center, rgba(0,6,6,0.75) 0%, transparent 72%)",
        }}
      />
    </div>
  );
};

/** 5. Kartu UI Melayang Pendamping (untuk preset kombo Laptop + Floating Panel) */
export const FloatingPanelFrame: React.FC<{
  width?: number;
  height?: number;
  screen?: ScreenSpec;
  defaultUi?: ScreenUiPreset;
}> = ({ width = 340, height = 270, screen, defaultUi = "pt-quota" }) => (
  <div
    style={{
      width,
      height,
      borderRadius: 24,
      padding: 2.5,
      background: `linear-gradient(145deg, ${MEMBERA.mint}66 0%, #154E4A 50%, rgba(245,184,61,0.45) 100%)`,
      boxShadow: "0 30px 64px rgba(0, 8, 8, 0.82)",
      boxSizing: "border-box",
      flexShrink: 0,
    }}
  >
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: 21.5,
        overflow: "hidden",
        background: "#061E1D",
        position: "relative",
      }}
    >
      <ScreenContent spec={screen} defaultUi={defaultUi} />
      <div style={GLASS_SHEEN} />
    </div>
  </div>
);
