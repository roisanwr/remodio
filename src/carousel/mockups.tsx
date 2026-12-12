import React from "react";
import { AbsoluteFill } from "remotion";
import type { DarkBackgroundId } from "./backgrounds";
import { FloatingPanelFrame, HandPhoneFrame, LaptopFrame, PhoneFrame, TabletFrame } from "./devices";
import type { ScreenSpec, ScreenUiPreset } from "./screens";

export type MockupFamily =
  | "Phone: Clean"
  | "Phone: 3D & Crop"
  | "Phone: Hand Held"
  | "Phone: Multi"
  | "Tablet: Studio"
  | "Tablet: 3D & Dual"
  | "Laptop: Clean"
  | "Laptop: 3D & Panel"
  | "Ecosystem Combo";

export type MockupPresetMeta = {
  id: MockupPresetId;
  code: string;
  name: string;
  family: MockupFamily;
  devices: string;
  sampleBg: DarkBackgroundId;
  sampleHeadline: string;
  defaultUi: ScreenUiPreset;
  secondaryUi?: ScreenUiPreset;
  tertiaryUi?: ScreenUiPreset;
};

export const MOCKUP_PRESETS = [
  // Row 1 — Phone: Clean (01–04)
  {
    id: "phone-center-peek",
    code: "01",
    name: "Phone Bottom Peek",
    family: "Phone: Clean",
    devices: "HP",
    sampleBg: "photo-gym-floor",
    sampleHeadline: "QR pass langsung\ndi **HP member.**",
    defaultUi: "qr-pass",
  },
  {
    id: "phone-float-center",
    code: "02",
    name: "Phone Center Float",
    family: "Phone: Clean",
    devices: "HP",
    sampleBg: "aurora-horizon",
    sampleHeadline: "Cek sisa sesi\nkapan **saja.**",
    defaultUi: "pt-quota",
  },
  {
    id: "phone-tilt-right",
    code: "03",
    name: "Phone Tilt Right",
    family: "Phone: Clean",
    devices: "HP",
    sampleBg: "photo-barbell-plates",
    sampleHeadline: "Tanpa kartu\n**fisik hilang.**",
    defaultUi: "qr-pass",
  },
  {
    id: "phone-tilt-left",
    code: "04",
    name: "Phone Tilt Left",
    family: "Phone: Clean",
    devices: "HP",
    sampleBg: "photo-boxing-bag",
    sampleHeadline: "Atur izin staf\ndari **genggaman.**",
    defaultUi: "staff-roles",
  },

  // Row 2 — Phone: 3D & Crop (05–08)
  {
    id: "phone-iso-left",
    code: "05",
    name: "Phone 3D Iso Left",
    family: "Phone: 3D & Crop",
    devices: "HP",
    sampleBg: "art-obsidian-ribbon",
    sampleHeadline: "Tampilan modern\n**serba cepat.**",
    defaultUi: "qr-pass",
  },
  {
    id: "phone-iso-right",
    code: "06",
    name: "Phone 3D Iso Right",
    family: "Phone: 3D & Crop",
    devices: "HP",
    sampleBg: "photo-studio-beams",
    sampleHeadline: "Kuota PT aman\n**anti hangus.**",
    defaultUi: "pt-quota",
  },
  {
    id: "phone-macro-zoom",
    code: "07",
    name: "Phone Macro Zoom",
    family: "Phone: 3D & Crop",
    devices: "HP",
    sampleBg: "art-fluted-concrete",
    sampleHeadline: "Status aktif\n**langsung jelas.**",
    defaultUi: "qr-pass",
  },
  {
    id: "phone-side-bleed",
    code: "08",
    name: "Phone Side Peek",
    family: "Phone: 3D & Crop",
    devices: "HP",
    sampleBg: "photo-smart-lockers",
    sampleHeadline: "Satu ketuk\npindah **cabang.**",
    defaultUi: "branch-switcher",
  },

  // Row 3 — Phone: Hand Held (09–12)
  {
    id: "hand-phone-center",
    code: "09",
    name: "Left Hand Straight",
    family: "Phone: Hand Held",
    devices: "Tangan + HP",
    sampleBg: "photo-frontdesk-counter",
    sampleHeadline: "Datang, buka QR,\n**langsung scan.**",
    defaultUi: "qr-pass",
  },
  {
    id: "hand-phone-right",
    code: "10",
    name: "Right Hand Straight",
    family: "Phone: Hand Held",
    devices: "Tangan + HP",
    sampleBg: "photo-ribbed-glass",
    sampleHeadline: "Member cek kuota\n**sendiri di HP.**",
    defaultUi: "pt-quota",
  },
  {
    id: "hand-phone-tilt",
    code: "11",
    name: "Hand Dynamic Tilt",
    family: "Phone: Hand Held",
    devices: "Tangan + HP",
    sampleBg: "photo-gym-corridor",
    sampleHeadline: "Masuk gym cepat\n**tanpa antre.**",
    defaultUi: "qr-pass",
  },
  {
    id: "hand-phone-closeup",
    code: "12",
    name: "Hand Hero Close-Up",
    family: "Phone: Hand Held",
    devices: "Tangan + HP",
    sampleBg: "photo-kettlebell-floor",
    sampleHeadline: "Izin tiap staf\n**tinggal geser.**",
    defaultUi: "staff-roles",
  },

  // Row 4 — Phone: Multi (13–16)
  {
    id: "phone-duo-overlap",
    code: "13",
    name: "Dual Phone Overlap",
    family: "Phone: Multi",
    devices: "2 HP",
    sampleBg: "ribbon-sweep",
    sampleHeadline: "Staf & member\n**satu sistem.**",
    defaultUi: "qr-pass",
    secondaryUi: "pt-quota",
  },
  {
    id: "phone-duo-fan",
    code: "14",
    name: "Dual Phone V-Fan",
    family: "Phone: Multi",
    devices: "2 HP",
    sampleBg: "photo-curved-mesh",
    sampleHeadline: "Bandingkan dua\n**tampilan gym.**",
    defaultUi: "whitelabel-amber",
    secondaryUi: "qr-pass",
  },
  {
    id: "phone-trio-showcase",
    code: "15",
    name: "Triple White-Label",
    family: "Phone: Multi",
    devices: "3 HP",
    sampleBg: "monogram-tile",
    sampleHeadline: "Gym kamu.\n**Warna kamu.**",
    defaultUi: "qr-pass",
    secondaryUi: "whitelabel-amber",
    tertiaryUi: "whitelabel-crimson",
  },
  {
    id: "phone-duo-stagger",
    code: "16",
    name: "Dual Phone Stagger",
    family: "Phone: Multi",
    devices: "2 HP",
    sampleBg: "photo-spiral-well",
    sampleHeadline: "Riwayat & kuota\n**selalu sinkron.**",
    defaultUi: "pt-quota",
    secondaryUi: "staff-roles",
  },

  // Row 5 — Tablet: Studio (17–20)
  {
    id: "tablet-landscape-center",
    code: "17",
    name: "Tablet Landscape",
    family: "Tablet: Studio",
    devices: "Tablet",
    sampleBg: "photo-frontdesk-counter",
    sampleHeadline: "Cukup tablet\ndi **meja depan.**",
    defaultUi: "frontdesk-scan",
  },
  {
    id: "tablet-landscape-peek",
    code: "18",
    name: "Tablet Bottom Peek",
    family: "Tablet: Studio",
    devices: "Tablet",
    sampleBg: "photo-teal-gallery",
    sampleHeadline: "Scan QR member\n**0,3 detik.**",
    defaultUi: "frontdesk-scan",
  },
  {
    id: "tablet-portrait-tilt",
    code: "19",
    name: "Tablet Portrait Tilt",
    family: "Tablet: Studio",
    devices: "Tablet",
    sampleBg: "photo-cable-stack",
    sampleHeadline: "Atur peran staf\n**tiap jabatan.**",
    defaultUi: "staff-roles",
  },
  {
    id: "tablet-right-bleed",
    code: "20",
    name: "Tablet Bleed Right",
    family: "Tablet: Studio",
    devices: "Tablet",
    sampleBg: "swiss-columns",
    sampleHeadline: "Pantau semua\n**cabang aktif.**",
    defaultUi: "branch-switcher",
  },

  // Row 6 — Tablet: 3D & Dual (21–24)
  {
    id: "tablet-iso-left",
    code: "21",
    name: "Tablet 3D Iso Left",
    family: "Tablet: 3D & Dual",
    devices: "Tablet",
    sampleBg: "perspective-floor",
    sampleHeadline: "Frontdesk rapi\n**tanpa buku.**",
    defaultUi: "frontdesk-scan",
  },
  {
    id: "tablet-iso-right",
    code: "22",
    name: "Tablet 3D Iso Right",
    family: "Tablet: 3D & Dual",
    devices: "Tablet",
    sampleBg: "photo-amber-tunnel",
    sampleHeadline: "Kelola cabang\n**dalam 1 layar.**",
    defaultUi: "branch-switcher",
  },
  {
    id: "tablet-flatlay-angle",
    code: "23",
    name: "Tablet Desk Angle",
    family: "Tablet: 3D & Dual",
    devices: "Tablet",
    sampleBg: "photo-gym-floor",
    sampleHeadline: "Langsung jalan\ndi **tablet biasa.**",
    defaultUi: "frontdesk-scan",
  },
  {
    id: "tablet-duo-stack",
    code: "24",
    name: "Dual Tablet Stack",
    family: "Tablet: 3D & Dual",
    devices: "2 Tablet",
    sampleBg: "isometric-blocks",
    sampleHeadline: "Beda cabang,\n**tetap satu data.**",
    defaultUi: "branch-switcher",
    secondaryUi: "frontdesk-scan",
  },

  // Row 7 — Laptop: Clean (25–28)
  {
    id: "laptop-front-center",
    code: "25",
    name: "Laptop Center Hero",
    family: "Laptop: Clean",
    devices: "Laptop",
    sampleBg: "spotlight-cone",
    sampleHeadline: "Dashboard owner\n**serba transparan.**",
    defaultUi: "owner-dashboard",
  },
  {
    id: "laptop-right-bleed",
    code: "26",
    name: "Laptop Bleed Right",
    family: "Laptop: Clean",
    devices: "Laptop",
    sampleBg: "photo-ribbed-glass",
    sampleHeadline: "Lihat jam ramai\ngym **real-time.**",
    defaultUi: "owner-dashboard",
  },
  {
    id: "laptop-left-bleed",
    code: "27",
    name: "Laptop Bleed Left",
    family: "Laptop: Clean",
    devices: "Laptop",
    sampleBg: "photo-gym-corridor",
    sampleHeadline: "Semua cabang\n**dalam pantauan.**",
    defaultUi: "branch-switcher",
  },
  {
    id: "laptop-bottom-closeup",
    code: "28",
    name: "Laptop Macro Peek",
    family: "Laptop: Clean",
    devices: "Laptop",
    sampleBg: "art-fluted-concrete",
    sampleHeadline: "Rekap harian\n**otomatis beres.**",
    defaultUi: "owner-dashboard",
  },

  // Row 8 — Laptop: 3D & Panel (29–32)
  {
    id: "laptop-iso-left",
    code: "29",
    name: "Laptop 3D Left",
    family: "Laptop: 3D & Panel",
    devices: "Laptop",
    sampleBg: "amber-eclipse",
    sampleHeadline: "Buka di browser.\n**Langsung pakai.**",
    defaultUi: "owner-dashboard",
  },
  {
    id: "laptop-iso-right",
    code: "30",
    name: "Laptop 3D Right",
    family: "Laptop: 3D & Panel",
    devices: "Laptop",
    sampleBg: "photo-studio-beams",
    sampleHeadline: "Sistem gym mulai\n**Rp 99rb/bln.**",
    defaultUi: "owner-dashboard",
  },
  {
    id: "laptop-float-tilt",
    code: "31",
    name: "Laptop Sporty Tilt",
    family: "Laptop: 3D & Panel",
    devices: "Laptop",
    sampleBg: "split-duotone",
    sampleHeadline: "Kendali penuh\n**di tangan owner.**",
    defaultUi: "owner-dashboard",
  },
  {
    id: "laptop-dual-screens",
    code: "32",
    name: "Laptop + UI Card",
    family: "Laptop: 3D & Panel",
    devices: "Laptop + Panel",
    sampleBg: "circuit-trace",
    sampleHeadline: "Potong kuota PT\n**jalan otomatis.**",
    defaultUi: "owner-dashboard",
    secondaryUi: "pt-quota",
  },

  // Row 9 — Ecosystem Combo (33–36)
  {
    id: "combo-tablet-phone",
    code: "33",
    name: "Tablet + Phone",
    family: "Ecosystem Combo",
    devices: "Tablet + HP",
    sampleBg: "photo-frontdesk-counter",
    sampleHeadline: "Frontdesk & HP\n**tersambung.**",
    defaultUi: "frontdesk-scan",
    secondaryUi: "qr-pass",
  },
  {
    id: "combo-laptop-phone",
    code: "34",
    name: "Laptop + Phone",
    family: "Ecosystem Combo",
    devices: "Laptop + HP",
    sampleBg: "art-obsidian-ribbon",
    sampleHeadline: "Dari meja owner\nke **HP member.**",
    defaultUi: "owner-dashboard",
    secondaryUi: "qr-pass",
  },
  {
    id: "combo-laptop-tablet",
    code: "35",
    name: "Laptop + Tablet",
    family: "Ecosystem Combo",
    devices: "Laptop + Tablet",
    sampleBg: "photo-teal-gallery",
    sampleHeadline: "Satu ekosistem.\n**Multi-cabang.**",
    defaultUi: "owner-dashboard",
    secondaryUi: "branch-switcher",
  },
  {
    id: "combo-hand-tablet",
    code: "36",
    name: "Hand HP + Tablet",
    family: "Ecosystem Combo",
    devices: "Tangan HP + Tablet",
    sampleBg: "photo-gym-floor",
    sampleHeadline: "Scan di depan.\n**Otomatis tercatat.**",
    defaultUi: "qr-pass",
    secondaryUi: "frontdesk-scan",
  },
] as const;

export type MockupPresetId = (typeof MOCKUP_PRESETS)[number]["id"];

export type DeviceMockupProps = {
  preset: MockupPresetId;
  screen?: ScreenSpec;
  secondaryScreen?: ScreenSpec;
  tertiaryScreen?: ScreenSpec;
};

/** Helper pembungkus panggung 3D transparan berukuran penuh 1080x1350 */
const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      overflow: "hidden",
      pointerEvents: "none",
      perspective: 1450,
    }}
  >
    {children}
  </AbsoluteFill>
);

const pos = (style: React.CSSProperties): React.CSSProperties => ({
  position: "absolute",
  ...style,
});

export const DeviceMockup: React.FC<DeviceMockupProps> = ({
  preset,
  screen,
  secondaryScreen,
  tertiaryScreen,
}) => {
  const meta = MOCKUP_PRESETS.find((m) => m.id === preset);
  const d1 = meta?.defaultUi ?? "qr-pass";
  const d2 = (meta && "secondaryUi" in meta ? meta.secondaryUi : undefined) ?? "pt-quota";
  const d3 = (meta && "tertiaryUi" in meta ? meta.tertiaryUi : undefined) ?? "whitelabel-crimson";

  switch (preset) {
    /* ---------- Row 1: Phone Clean ---------- */
    case "phone-center-peek":
      return (
        <Stage>
          <div style={pos({ left: "50%", bottom: -140, transform: "translateX(-50%)" })}>
            <PhoneFrame width={410} screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    case "phone-float-center":
      return (
        <Stage>
          <div style={pos({ left: "50%", top: 500, transform: "translateX(-50%)" })}>
            <PhoneFrame width={332} screen={screen} defaultUi={d1} rimAccent="amber" />
          </div>
        </Stage>
      );

    case "phone-tilt-right":
      return (
        <Stage>
          <div style={pos({ right: 118, bottom: -68, transform: "rotate(-9deg)" })}>
            <PhoneFrame width={380} screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    case "phone-tilt-left":
      return (
        <Stage>
          <div style={pos({ left: 118, bottom: -68, transform: "rotate(9deg)" })}>
            <PhoneFrame width={380} screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    /* ---------- Row 2: Phone 3D & Crop ---------- */
    case "phone-iso-left":
      return (
        <Stage>
          <div
            style={pos({
              left: "50%",
              top: 500,
              transform: "translateX(-48%) rotateY(-22deg) rotateX(10deg) rotateZ(6deg)",
            })}
          >
            <PhoneFrame width={356} screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    case "phone-iso-right":
      return (
        <Stage>
          <div
            style={pos({
              left: "50%",
              top: 500,
              transform: "translateX(-52%) rotateY(22deg) rotateX(10deg) rotateZ(-6deg)",
            })}
          >
            <PhoneFrame width={356} screen={screen} defaultUi={d1} rimAccent="amber" />
          </div>
        </Stage>
      );

    case "phone-macro-zoom":
      return (
        <Stage>
          <div style={pos({ left: "50%", bottom: -295, transform: "translateX(-50%)" })}>
            <PhoneFrame width={530} screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    case "phone-side-bleed":
      return (
        <Stage>
          <div style={pos({ right: -70, top: 495, transform: "rotate(-6deg)" })}>
            <PhoneFrame width={390} screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    /* ---------- Row 3: Phone Hand Held ---------- */
    case "hand-phone-center":
      return (
        <Stage>
          <div style={pos({ left: "48%", bottom: -44, transform: "translateX(-50%)" })}>
            <HandPhoneFrame size={845} screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    case "hand-phone-right":
      return (
        <Stage>
          <div style={pos({ left: "52%", bottom: -44, transform: "translateX(-50%)" })}>
            <HandPhoneFrame size={845} mirror screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    case "hand-phone-tilt":
      return (
        <Stage>
          <div style={pos({ left: 82, bottom: -68, transform: "rotate(-11deg)" })}>
            <HandPhoneFrame size={860} screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    case "hand-phone-closeup":
      return (
        <Stage>
          <div style={pos({ right: -10, bottom: -130, transform: "rotate(7deg)" })}>
            <HandPhoneFrame size={980} mirror screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    /* ---------- Row 4: Multi-Phone ---------- */
    case "phone-duo-overlap":
      return (
        <Stage>
          <div style={pos({ right: 130, bottom: -105, transform: "rotate(10deg)", opacity: 0.94 })}>
            <PhoneFrame width={340} screen={secondaryScreen} defaultUi={d2} rimAccent="neutral" />
          </div>
          <div style={pos({ left: 155, bottom: -75, transform: "rotate(-4deg)" })}>
            <PhoneFrame width={356} screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    case "phone-duo-fan":
      return (
        <Stage>
          <div style={pos({ left: 155, bottom: -95, transform: "rotate(-11deg)" })}>
            <PhoneFrame width={346} screen={screen} defaultUi={d1} rimAccent="amber" />
          </div>
          <div style={pos({ right: 155, bottom: -95, transform: "rotate(11deg)" })}>
            <PhoneFrame width={346} screen={secondaryScreen} defaultUi={d2} />
          </div>
        </Stage>
      );

    case "phone-trio-showcase":
      return (
        <Stage>
          <div style={pos({ left: 56, bottom: -110, transform: "rotate(-8deg)" })}>
            <PhoneFrame width={295} screen={secondaryScreen} defaultUi={d2} rimAccent="amber" />
          </div>
          <div style={pos({ right: 56, bottom: -110, transform: "rotate(8deg)" })}>
            <PhoneFrame width={295} screen={tertiaryScreen} defaultUi={d3} rimAccent="neutral" />
          </div>
          <div style={pos({ left: "50%", bottom: -68, transform: "translateX(-50%)" })}>
            <PhoneFrame width={340} screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    case "phone-duo-stagger":
      return (
        <Stage>
          <div style={pos({ left: 148, top: 495 })}>
            <PhoneFrame width={336} screen={screen} defaultUi={d1} />
          </div>
          <div style={pos({ right: 148, top: 615 })}>
            <PhoneFrame width={336} screen={secondaryScreen} defaultUi={d2} rimAccent="neutral" />
          </div>
        </Stage>
      );

    /* ---------- Row 5: Tablet Studio ---------- */
    case "tablet-landscape-center":
      return (
        <Stage>
          <div style={pos({ left: "50%", top: 560, transform: "translateX(-50%)" })}>
            <TabletFrame width={830} orientation="landscape" screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    case "tablet-landscape-peek":
      return (
        <Stage>
          <div style={pos({ left: "50%", bottom: -55, transform: "translateX(-50%)" })}>
            <TabletFrame width={920} orientation="landscape" screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    case "tablet-portrait-tilt":
      return (
        <Stage>
          <div style={pos({ left: "50%", bottom: -85, transform: "translateX(-48%) rotate(-7deg)" })}>
            <TabletFrame width={515} orientation="portrait" screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    case "tablet-right-bleed":
      return (
        <Stage>
          <div style={pos({ left: 165, top: 545 })}>
            <TabletFrame width={960} orientation="landscape" screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    /* ---------- Row 6: Tablet 3D & Dual ---------- */
    case "tablet-iso-left":
      return (
        <Stage>
          <div
            style={pos({
              left: "50%",
              top: 560,
              transform: "translateX(-48%) rotateY(-20deg) rotateX(11deg) rotateZ(3deg)",
            })}
          >
            <TabletFrame width={810} orientation="landscape" screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    case "tablet-iso-right":
      return (
        <Stage>
          <div
            style={pos({
              left: "50%",
              top: 560,
              transform: "translateX(-52%) rotateY(20deg) rotateX(11deg) rotateZ(-3deg)",
            })}
          >
            <TabletFrame width={810} orientation="landscape" screen={screen} defaultUi={d1} rimAccent="amber" />
          </div>
        </Stage>
      );

    case "tablet-flatlay-angle":
      return (
        <Stage>
          <div
            style={pos({
              left: "50%",
              top: 575,
              transform: "translateX(-50%) rotateX(28deg) rotateZ(-14deg)",
            })}
          >
            <TabletFrame width={810} orientation="landscape" screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    case "tablet-duo-stack":
      return (
        <Stage>
          <div style={pos({ right: 54, top: 505, transform: "rotate(5deg)", opacity: 0.9 })}>
            <TabletFrame width={690} orientation="landscape" screen={secondaryScreen} defaultUi={d2} rimAccent="neutral" />
          </div>
          <div style={pos({ left: 66, top: 675, transform: "rotate(-4deg)" })}>
            <TabletFrame width={720} orientation="landscape" screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    /* ---------- Row 7: Laptop Clean ---------- */
    case "laptop-front-center":
      return (
        <Stage>
          <div style={pos({ left: "50%", top: 585, transform: "translateX(-50%)" })}>
            <LaptopFrame width={910} screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    case "laptop-right-bleed":
      return (
        <Stage>
          <div style={pos({ left: 105, top: 565 })}>
            <LaptopFrame width={1080} screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    case "laptop-left-bleed":
      return (
        <Stage>
          <div style={pos({ right: 105, top: 565 })}>
            <LaptopFrame width={1080} screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    case "laptop-bottom-closeup":
      return (
        <Stage>
          <div style={pos({ left: "50%", bottom: -55, transform: "translateX(-50%)" })}>
            <LaptopFrame width={1060} screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    /* ---------- Row 8: Laptop 3D & Panel ---------- */
    case "laptop-iso-left":
      return (
        <Stage>
          <div
            style={pos({
              left: "50%",
              top: 585,
              transform: "translateX(-48%) rotateY(-18deg) rotateX(8deg) rotateZ(-2deg)",
            })}
          >
            <LaptopFrame width={900} screen={screen} defaultUi={d1} rimAccent="amber" />
          </div>
        </Stage>
      );

    case "laptop-iso-right":
      return (
        <Stage>
          <div
            style={pos({
              left: "50%",
              top: 585,
              transform: "translateX(-52%) rotateY(18deg) rotateX(8deg) rotateZ(2deg)",
            })}
          >
            <LaptopFrame width={900} screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    case "laptop-float-tilt":
      return (
        <Stage>
          <div style={pos({ left: "50%", top: 590, transform: "translateX(-50%) rotate(-6deg)" })}>
            <LaptopFrame width={880} screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );

    case "laptop-dual-screens":
      return (
        <Stage>
          <div style={pos({ left: 55, top: 510 })}>
            <LaptopFrame width={840} screen={screen} defaultUi={d1} rimAccent="neutral" />
          </div>
          <div style={pos({ right: 64, top: 720, transform: "rotate(3deg)" })}>
            <FloatingPanelFrame width={350} height={310} screen={secondaryScreen} defaultUi={d2} />
          </div>
        </Stage>
      );

    /* ---------- Row 9: Ecosystem Combo ---------- */
    case "combo-tablet-phone":
      return (
        <Stage>
          <div style={pos({ left: 68, top: 555 })}>
            <TabletFrame width={760} orientation="landscape" screen={screen} defaultUi={d1} rimAccent="neutral" />
          </div>
          <div style={pos({ right: 78, top: 615, transform: "rotate(4deg)" })}>
            <PhoneFrame width={290} screen={secondaryScreen} defaultUi={d2} rimAccent="amber" />
          </div>
        </Stage>
      );

    case "combo-laptop-phone":
      return (
        <Stage>
          <div style={pos({ left: 46, top: 585 })}>
            <LaptopFrame width={850} screen={screen} defaultUi={d1} rimAccent="neutral" />
          </div>
          <div style={pos({ right: 68, top: 620, transform: "rotate(5deg)" })}>
            <PhoneFrame width={284} screen={secondaryScreen} defaultUi={d2} />
          </div>
        </Stage>
      );

    case "combo-laptop-tablet":
      return (
        <Stage>
          <div style={pos({ left: 32, top: 505 })}>
            <LaptopFrame width={840} screen={screen} defaultUi={d1} rimAccent="neutral" />
          </div>
          <div style={pos({ right: 56, top: 685, transform: "rotate(4deg)" })}>
            <TabletFrame width={540} orientation="landscape" screen={secondaryScreen} defaultUi={d2} rimAccent="amber" />
          </div>
        </Stage>
      );

    case "combo-hand-tablet":
      return (
        <Stage>
          <div style={pos({ left: 54, top: 535, transform: "rotate(-4deg)" })}>
            <TabletFrame width={700} orientation="landscape" screen={secondaryScreen} defaultUi={d2} rimAccent="neutral" />
          </div>
          <div style={pos({ right: -75, bottom: -65, transform: "rotate(-6deg)" })}>
            <HandPhoneFrame size={740} mirror screen={screen} defaultUi={d1} />
          </div>
        </Stage>
      );
  }
};
