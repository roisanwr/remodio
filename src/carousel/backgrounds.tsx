import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { MEMBERA } from "../design-system/brand-membera";
import type { CarouselTheme } from "./theme";

export type BackgroundFamily =
  | "Brand & Kinetic"
  | "Architectural"
  | "Atmospheric"
  | "Organic & Data"
  | "Editorial Poster"
  | "Photo & 3D Art"
  | "Photo: Gym Gear"
  | "Photo: Club Spaces"
  | "Photo: Arch Light";

export type DarkBackgroundMeta = {
  id: DarkBackgroundId;
  code: string;
  name: string;
  family: BackgroundFamily;
  bestFor: string;
  sampleHeadline: string;
  sampleBody: string;
};

export const DARK_BACKGROUNDS = [
  // Family A — Brand & Kinetic
  {
    id: "watermark-classic",
    code: "01",
    name: "Watermark Classic",
    family: "Brand & Kinetic",
    bestFor: "Slide edukasi bersih & baseline brand",
    sampleHeadline: "Satu alur.\n**Nol buku.**",
    sampleBody: "Latar dasar Membera dengan pita logo halus di sudut kanan bawah.",
  },
  {
    id: "ribbon-sweep",
    code: "02",
    name: "Kinetic Ribbon Sweep",
    family: "Brand & Kinetic",
    bestFor: "Cover, transisi alur, & cerita progres",
    sampleHeadline: "Check-in cepat\ntanpa **antre.**",
    sampleBody: "Pita gradasi Membera melengkung dinamis memberi energi sporty.",
  },
  {
    id: "kinetic-chevrons",
    code: "03",
    name: "Sprint Chevron Tracks",
    family: "Brand & Kinetic",
    bestFor: "Slide kecepatan, alur kerja, & aksi instan",
    sampleHeadline: "Scan QR.\n**Langsung masuk.**",
    sampleBody: "Arah gerak atletik mendorong mata dari kiri atas ke tombol geser.",
  },
  {
    id: "monogram-tile",
    code: "04",
    name: "Diagonal Monogram Tile",
    family: "Brand & Kinetic",
    bestFor: "Slide branding, white-label, & identitas gym",
    sampleHeadline: "Gym kamu.\n**Warna kamu.**",
    sampleBody: "Pola pita geometris miring ber-vignette lembut ala apparel olahraga.",
  },

  // Family B — Architectural
  {
    id: "swiss-columns",
    code: "05",
    name: "Swiss Editorial Columns",
    family: "Architectural",
    bestFor: "Slide list, perbandingan fitur, & poin terstruktur",
    sampleHeadline: "Tiap staf punya\n**batas akses.**",
    sampleBody: "Grid editorial 4 kolom presisi dengan penanda koordinat mikro.",
  },
  {
    id: "perspective-floor",
    code: "06",
    name: "Perspective Studio Grid",
    family: "Architectural",
    bestFor: "Mockup UI, tampilan aplikasi, & ruang digital",
    sampleHeadline: "Semua data gym\ndalam **satu layar.**",
    sampleBody: "Lantai grid perspektif 3D memberi panggung bagi kartu UI tanpa ganggu judul.",
  },
  {
    id: "isometric-blocks",
    code: "07",
    name: "Isometric Branch Blocks",
    family: "Architectural",
    bestFor: "Multi-cabang, ekosistem, & paket modular",
    sampleHeadline: "Banyak cabang.\n**Satu sistem.**",
    sampleBody: "Susunan blok isometrik melambangkan cabang gym yang tersambung rapi.",
  },
  {
    id: "circuit-trace",
    code: "08",
    name: "Signal Trace Lines",
    family: "Architectural",
    bestFor: "Otomatisasi, FIFO kuota, & alur sistem",
    sampleHeadline: "Kuota sesi\n**kepotong otomatis.**",
    sampleBody: "Jalur skematik 45 derajat dengan titik sinyal Mint dan satu titik Amber.",
  },

  // Family C — Atmospheric
  {
    id: "aurora-horizon",
    code: "09",
    name: "Emerald Horizon Glow",
    family: "Atmospheric",
    bestFor: "Cover hero, statistik besar, & penutup CTA",
    sampleHeadline: "Bukan sistem gym\nyang **ribet.**",
    sampleBody: "Cahaya horizon melengkung lembut di tepi bawah dengan tekstur grain halus.",
  },
  {
    id: "amber-eclipse",
    code: "10",
    name: "Amber Eclipse Rim",
    family: "Atmospheric",
    bestFor: "Cover promo, harga soft opening, & klaim berani",
    sampleHeadline: "Mulai **Rp 99rb**\nper bulan.",
    sampleBody: "Lengkungan gerhana berbingkai cahaya Amber hangat untuk pemicu perhatian.",
  },
  {
    id: "spotlight-cone",
    code: "11",
    name: "Overhead Studio Spotlight",
    family: "Atmospheric",
    bestFor: "Highlight 1 fitur utama atau kartu tengah",
    sampleHeadline: "Owner tetap\n**pegang kendali.**",
    sampleBody: "Sorotan lampu studio dari tengah atas mengarahkan fokus ke titik tengah.",
  },
  {
    id: "split-duotone",
    code: "12",
    name: "Diagonal Duotone Split",
    family: "Atmospheric",
    bestFor: "Before/after, mitos vs fakta, & kontras tegas",
    sampleHeadline: "Masih catat\ndi **buku absen?**",
    sampleBody: "Bidang diagonal tajam Ink vs Deep Teal dibelah garis cahaya Mint.",
  },

  // Family D — Organic & Data
  {
    id: "topographic-contours",
    code: "13",
    name: "Topographic Elevation",
    family: "Organic & Data",
    bestFor: "Cerita pertumbuhan gym & skala bisnis",
    sampleHeadline: "Dari 1 cabang\nke **skala nasional.**",
    sampleBody: "Garis kontur elevasi organik memberi rasa modern dan tidak kaku.",
  },
  {
    id: "pulse-waveform",
    code: "14",
    name: "Cadence Pulse Waves",
    family: "Organic & Data",
    bestFor: "Statistik kunjungan, retensi, & ritme harian",
    sampleHeadline: "Pantau ramai gym\n**tiap jam.**",
    sampleBody: "Gelombang ritme latihan berlapis di sepertiga bawah layar.",
  },
  {
    id: "concentric-radar",
    code: "15",
    name: "Precision Radar Rings",
    family: "Organic & Data",
    bestFor: "Kontrol akses, keamanan data, & monitoring",
    sampleHeadline: "Siapa masuk,\n**langsung tercatat.**",
    sampleBody: "Cincin radar off-center dengan satu busur fokus Amber di kanan bawah.",
  },
  {
    id: "halftone-wave",
    code: "16",
    name: "Sporty Halftone Matrix",
    family: "Organic & Data",
    bestFor: "Cover enerjik, tips cepat, & gaya poster olahraga",
    sampleHeadline: "3 kebocoran\n**di meja frontdesk.**",
    sampleBody: "Matriks titik halftone bergelombang ala poster olahraga modern.",
  },

  // Family E — Editorial Poster
  {
    id: "brutalist-frame",
    code: "17",
    name: "Technical Spec Frame",
    family: "Editorial Poster",
    bestFor: "Checklist, spesifikasi paket, & panduan praktis",
    sampleHeadline: "Checklist gym\n**anti bocor.**",
    sampleBody: "Bingkai teknis presisi dengan siku bracket Mint dan label koordinat.",
  },
  {
    id: "giant-typo-ghost",
    code: "18",
    name: "Oversized Ghost Number",
    family: "Editorial Poster",
    bestFor: "Listicle bernomor (01, 02, 03) & langkah berurutan",
    sampleHeadline: "Langkah pertama:\n**buang kartu fisik.**",
    sampleBody: "Angka slide raksasa transparan di latar mengikuti urutan slide otomatis.",
  },
  {
    id: "diagonal-stripes",
    code: "19",
    name: "Athletic Track Stripes",
    family: "Editorial Poster",
    bestFor: "Cover hook kuat, pengumuman, & semangat gym",
    sampleHeadline: "Upgrade sistem\n**tanpa ribet.**",
    sampleBody: "Pita garis diagonal atletik dengan satu aksen tipis garis Amber.",
  },
  {
    id: "glass-shards",
    code: "20",
    name: "Layered Glass Shards",
    family: "Editorial Poster",
    bestFor: "Fitur white-label, tampilan modern, & showcase UI",
    sampleHeadline: "Tampil seperti\n**aplikasi sendiri.**",
    sampleBody: "Bidang kaca geometris bertumpuk dengan tepi pantulan cahaya Mint.",
  },

  // Family F — Photo & 3D Art
  {
    id: "photo-gym-floor",
    code: "21",
    name: "Dark Gym Studio Mood",
    family: "Photo & 3D Art",
    bestFor: "Cover utama feed & cerita nyata pemilik gym",
    sampleHeadline: "Gym makin ramai,\nmeja depan **tenang.**",
    sampleBody: "Atmosfer gym gelap berbalut cahaya teal dengan area judul aman terbaca.",
  },
  {
    id: "art-obsidian-ribbon",
    code: "22",
    name: "3D Sculpted Obsidian",
    family: "Photo & 3D Art",
    bestFor: "Cover premium, peluncuran fitur, & CTA kuat",
    sampleHeadline: "Ekosistem gym\n**serba rapi.**",
    sampleBody: "Pita 3D obsidian matte berpantulan emerald & rim cahaya Amber tipis.",
  },
  {
    id: "art-fluted-concrete",
    code: "23",
    name: "Architectural Fluted Wall",
    family: "Photo & 3D Art",
    bestFor: "Slide kredibilitas, keamanan, & bisnis serius",
    sampleHeadline: "Dibangun untuk\n**operasional nyata.**",
    sampleBody: "Tekstur beton fluted gelap dengan sorotan garis LED emerald di tepi kanan.",
  },
  {
    id: "photo-studio-beams",
    code: "24",
    name: "Atmospheric Light Beams",
    family: "Photo & 3D Art",
    bestFor: "Cover hero emosional, visi brand, & outro",
    sampleHeadline: "Fokus urus member,\nbukan **rekap manual.**",
    sampleBody: "Berkas cahaya studio menembus kabut teal dengan pantulan hangat bawah.",
  },

  // Family G — Photo: Gym Gear
  {
    id: "photo-barbell-plates",
    code: "25",
    name: "Barbell & Bumper Plates",
    family: "Photo: Gym Gear",
    bestFor: "Cover kekuatan brand, hook gym owner, & angka besar",
    sampleHeadline: "Alat gym mahal.\nMasa absen **buku?**",
    sampleBody: "Beban bumper matte hitam & knurling baja berbalut kilau emerald gelap.",
  },
  {
    id: "photo-kettlebell-floor",
    code: "26",
    name: "Kettlebell Studio Floor",
    family: "Photo: Gym Gear",
    bestFor: "Cover edukasi PT, kuota sesi, & studio fungsional",
    sampleHeadline: "Sesi PT tercatat.\n**Tanpa selisih.**",
    sampleBody: "Tiga kettlebell besi matte di lantai gelap dengan garis cahaya bawah.",
  },
  {
    id: "photo-cable-stack",
    code: "27",
    name: "Cable Weight Stack",
    family: "Photo: Gym Gear",
    bestFor: "Slide sistem terstruktur, jadwal beban, & operasional",
    sampleHeadline: "Semua beban kerja\n**lebih terukur.**",
    sampleBody: "Detail mesin kabel matte hitam di tepi kanan menjaga area kiri lega.",
  },
  {
    id: "photo-boxing-bag",
    code: "28",
    name: "Heavy Bag Haze",
    family: "Photo: Gym Gear",
    bestFor: "Studio muaythai/boxing, kelas rutin, & hook berani",
    sampleHeadline: "Latihan keras.\nSistem **serba ringan.**",
    sampleBody: "Siluet samsak kulit gelap dalam kabut cahaya emerald di sisi kanan.",
  },

  // Family H — Photo: Club Spaces
  {
    id: "photo-gym-corridor",
    code: "29",
    name: "Concrete Club Corridor",
    family: "Photo: Club Spaces",
    bestFor: "Multi-cabang, ekspansi gym, & visi skala nasional",
    sampleHeadline: "Siap buka cabang\n**berikutnya?**",
    sampleBody: "Lorong beton gelap dengan celah lampu linear mengarah ke kedalaman.",
  },
  {
    id: "photo-frontdesk-counter",
    code: "30",
    name: "Minimalist Frontdesk",
    family: "Photo: Club Spaces",
    bestFor: "Alur frontdesk, QR check-in, & kesan pertama member",
    sampleHeadline: "Meja depan rapi\n**tanpa antre.**",
    sampleBody: "Meja resepsionis batu basal gelap dengan strip cahaya Amber hangat.",
  },
  {
    id: "photo-smart-lockers",
    code: "31",
    name: "Obsidian Smart Lockers",
    family: "Photo: Club Spaces",
    bestFor: "Fitur Smart Locker, kontrol akses staf, & keamanan",
    sampleHeadline: "Akses terkunci.\n**Owner tenang.**",
    sampleBody: "Pintu loker obsidian matte dengan garis cahaya vertikal emerald-mint.",
  },
  {
    id: "photo-ribbed-glass",
    code: "32",
    name: "Smoked Ribbed Glass",
    family: "Photo: Club Spaces",
    bestFor: "White-label branding, tampilan premium, & transisi halus",
    sampleHeadline: "Bukan aplikasi\n**numpang nama.**",
    sampleBody: "Kaca fluted gelap membias cahaya emerald dan sentuhan Amber halus.",
  },

  // Family I — Photo: Arch Light
  {
    id: "photo-curved-mesh",
    code: "33",
    name: "Curved Perforated Facade",
    family: "Photo: Arch Light",
    bestFor: "Cover modern tech-sport, arsitektur sistem, & CTA",
    sampleHeadline: "Satu ekosistem\nuntuk **semua.**",
    sampleBody: "Kurva fasad logam gelap menyapu kanan dengan ruang malam bersih di kiri.",
  },
  {
    id: "photo-spiral-well",
    code: "34",
    name: "Concrete Spiral Vortex",
    family: "Photo: Arch Light",
    bestFor: "Alur retensi member, siklus langganan, & hook unik",
    sampleHeadline: "Berhenti muter\ndi **rekap Excel.**",
    sampleBody: "Tangga spiral beton gelap bergradasi emerald menarik fokus ke tengah.",
  },
  {
    id: "photo-amber-tunnel",
    code: "35",
    name: "Amber Perspective Tunnel",
    family: "Photo: Arch Light",
    bestFor: "Cover promo 99rb, terobosan cepat, & hook berenergi",
    sampleHeadline: "Jalan pintas\n**rapikan gym.**",
    sampleBody: "Terowongan baja gelap dibelah garis cahaya Amber hangat memantul lantai.",
  },
  {
    id: "photo-teal-gallery",
    code: "36",
    name: "Reflective Teal Gallery",
    family: "Photo: Arch Light",
    bestFor: "Slide masa depan gym, peluncuran fitur, & penutup",
    sampleHeadline: "Standar baru\n**gym modern.**",
    sampleBody: "Galeri arsitektur gelap dengan horizon cahaya emerald memantul lantai.",
  },
] as const;

export type DarkBackgroundId = (typeof DARK_BACKGROUNDS)[number]["id"];

const SVG_BASE: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  pointerEvents: "none",
};

/** Grain SVG halus dan deterministik untuk mencegah banding di gradien gelap. */
const GrainLayer: React.FC<{ id: string; opacity?: number }> = ({ id, opacity = 0.055 }) => (
  <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
    <defs>
      <filter id={id} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="3" seed="11" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
    </defs>
    <rect width="1080" height="1350" filter={`url(#${id})`} opacity={opacity} />
  </svg>
);

/* ---------- 01. Watermark Classic ---------- */
const BgWatermarkClassic: React.FC<{ t: CarouselTheme }> = ({ t }) => (
  <>
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: t.bg,
      }}
    />
    <Img
      src={staticFile(t.mark)}
      style={{
        position: "absolute",
        right: -260,
        bottom: -120,
        width: 980,
        opacity: t.marker ? 0.07 : 0.1,
      }}
    />
  </>
);

/* ---------- 02. Kinetic Ribbon Sweep ---------- */
const BgRibbonSweep: React.FC = () => (
  <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
    <defs>
      <linearGradient id="bg02-grad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor={MEMBERA.deepTeal} stopOpacity="0.92" />
        <stop offset="52%" stopColor={MEMBERA.emerald} stopOpacity="0.46" />
        <stop offset="100%" stopColor={MEMBERA.mint} stopOpacity="0.22" />
      </linearGradient>
      <linearGradient id="bg02-stroke" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor={MEMBERA.emerald} stopOpacity="0.05" />
        <stop offset="55%" stopColor={MEMBERA.mint} stopOpacity="0.55" />
        <stop offset="100%" stopColor={MEMBERA.amber} stopOpacity="0.65" />
      </linearGradient>
      <radialGradient id="bg02-glow" cx="84%" cy="76%" r="55%">
        <stop offset="0%" stopColor={MEMBERA.emerald} stopOpacity="0.22" />
        <stop offset="100%" stopColor={MEMBERA.ink} stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="1080" height="1350" fill={MEMBERA.ink} />
    <rect width="1080" height="1350" fill="url(#bg02-glow)" />
    {/* Pita utama melengkung */}
    <path
      d="M -120 1280 C 260 1160, 460 880, 1180 620 L 1180 960 C 660 1080, 420 1320, 140 1440 Z"
      fill="url(#bg02-grad)"
    />
    {/* Pita bayangan kedua */}
    <path
      d="M 140 1420 C 460 1220, 680 1020, 1160 860 L 1160 1420 Z"
      fill={MEMBERA.deepTeal}
      opacity="0.55"
    />
    {/* Garis kecepatan sejajar */}
    <path
      d="M -80 1205 C 280 1090, 470 820, 1140 555"
      fill="none"
      stroke="url(#bg02-stroke)"
      strokeWidth="3"
    />
    <path
      d="M 80 1390 C 420 1220, 620 970, 1160 740"
      fill="none"
      stroke={MEMBERA.mint}
      strokeOpacity="0.18"
      strokeWidth="2"
    />
  </svg>
);

/* ---------- 03. Sprint Chevron Tracks ---------- */
const BgKineticChevrons: React.FC = () => {
  const offsets = [0, 145, 290, 435];
  return (
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <defs>
        <linearGradient id="bg03-fade" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={MEMBERA.deepTeal} stopOpacity="0.1" />
          <stop offset="55%" stopColor={MEMBERA.deepTeal} stopOpacity="0.72" />
          <stop offset="100%" stopColor={MEMBERA.forest} stopOpacity="0.38" />
        </linearGradient>
        <radialGradient id="bg03-spot" cx="85%" cy="82%" r="60%">
          <stop offset="0%" stopColor={MEMBERA.emerald} stopOpacity="0.18" />
          <stop offset="100%" stopColor={MEMBERA.ink} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1080" height="1350" fill={MEMBERA.ink} />
      <rect width="1080" height="1350" fill="url(#bg03-spot)" />
      {offsets.map((dx, i) => {
        const x = 320 + dx;
        const opacity = 0.24 + i * 0.16;
        return (
          <g key={dx} transform={`translate(${x}, 610)`}>
            <polygon
              points="0,0 110,0 280,310 110,620 0,620 170,310"
              fill="url(#bg03-fade)"
              opacity={opacity}
            />
            <polyline
              points="110,0 280,310 110,620"
              fill="none"
              stroke={i === 2 ? MEMBERA.amber : MEMBERA.mint}
              strokeOpacity={i === 2 ? 0.52 : 0.22 + i * 0.08}
              strokeWidth={i === 2 ? 4 : 2.5}
            />
          </g>
        );
      })}
      {/* Garis lintasan tipis horizontal di dasar */}
      <line x1="88" y1="1215" x2="992" y2="1215" stroke={MEMBERA.mint} strokeOpacity="0.14" strokeWidth="2" />
    </svg>
  );
};

/* ---------- 04. Diagonal Monogram Tile ---------- */
const BgMonogramTile: React.FC = () => (
  <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
    <defs>
      <pattern id="bg04-pat" width="160" height="110" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
        {/* Motif pita M/infinity abstrak khas Membera */}
        <path
          d="M 18 76 C 18 32, 54 32, 80 56 C 106 80, 142 80, 142 34"
          fill="none"
          stroke="#136A63"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 18 34 C 44 34, 62 52, 80 56 C 98 60, 116 76, 142 76"
          fill="none"
          stroke={MEMBERA.mint}
          strokeOpacity="0.22"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </pattern>
      <radialGradient id="bg04-vignette" cx="35%" cy="34%" r="72%">
        <stop offset="0%" stopColor={MEMBERA.ink} stopOpacity="0.94" />
        <stop offset="52%" stopColor={MEMBERA.ink} stopOpacity="0.78" />
        <stop offset="100%" stopColor={MEMBERA.ink} stopOpacity="0.12" />
      </radialGradient>
    </defs>
    <rect width="1080" height="1350" fill={MEMBERA.ink} />
    <rect width="1080" height="1350" fill="url(#bg04-pat)" opacity="0.58" />
    <rect width="1080" height="1350" fill="url(#bg04-vignette)" />
    {/* Aksen tepi bawah tipis */}
    <rect x="0" y="1338" width="1080" height="12" fill={MEMBERA.emerald} opacity="0.35" />
  </svg>
);

/* ---------- 05. Swiss Editorial Columns ---------- */
const BgSwissColumns: React.FC = () => {
  const cols = [88, 314, 540, 766, 992];
  const rows = [180, 560, 940, 1210];
  return (
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <rect width="1080" height="1350" fill={MEMBERA.ink} />
      {/* Kolom aksen halus di sisi kanan */}
      <rect x="766" y="0" width="226" height="1350" fill={MEMBERA.deepTeal} opacity="0.32" />
      <rect x="766" y="940" width="226" height="270" fill={MEMBERA.forest} opacity="0.22" />
      {/* Garis kolom vertikal */}
      {cols.map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="1350" stroke="#0F5C58" strokeOpacity="0.52" strokeWidth="1.5" />
      ))}
      {/* Garis panduan horizontal */}
      {rows.map((y) => (
        <line key={y} x1="0" y1={y} x2="1080" y2={y} stroke="#0F5C58" strokeOpacity="0.32" strokeWidth="1.5" />
      ))}
      {/* Crosshairs (+) di perpotongan terpilih */}
      {[
        [314, 560],
        [766, 560],
        [766, 940],
        [314, 940],
      ].map(([cx, cy], idx) => (
        <g key={idx} stroke={idx === 2 ? MEMBERA.amber : MEMBERA.mint} strokeOpacity={idx === 2 ? 0.85 : 0.45} strokeWidth="2.2">
          <line x1={cx - 10} y1={cy} x2={cx + 10} y2={cy} />
          <line x1={cx} y1={cy - 10} x2={cx} y2={cy + 10} />
        </g>
      ))}
      {/* Indeks kolom mikro di pinggir bawah */}
      {["C.01", "C.02", "C.03", "C.04"].map((label, i) => (
        <text
          key={label}
          x={cols[i] + 14}
          y="1200"
          fill="#4A8A7F"
          fontSize="16"
          fontWeight="700"
          letterSpacing="2"
          fontFamily="monospace"
        >
          {label}
        </text>
      ))}
    </svg>
  );
};

/* ---------- 06. Perspective Studio Grid ---------- */
const BgPerspectiveFloor: React.FC = () => {
  const horizonY = 740;
  const vpX = 540;
  const rays = [-9, -7, -5, -3, -1.5, 0, 1.5, 3, 5, 7, 9];
  const hSteps = [0.04, 0.09, 0.16, 0.25, 0.37, 0.52, 0.72, 0.96];
  return (
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <defs>
        <linearGradient id="bg06-floor" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={MEMBERA.emerald} stopOpacity="0.18" />
          <stop offset="35%" stopColor={MEMBERA.deepTeal} stopOpacity="0.45" />
          <stop offset="100%" stopColor={MEMBERA.ink} stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="bg06-horizon" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={MEMBERA.mint} stopOpacity="0" />
          <stop offset="50%" stopColor={MEMBERA.mint} stopOpacity="0.6" />
          <stop offset="100%" stopColor={MEMBERA.mint} stopOpacity="0" />
        </linearGradient>
        <radialGradient id="bg06-glow" cx="50%" cy="55%" r="42%">
          <stop offset="0%" stopColor={MEMBERA.emerald} stopOpacity="0.24" />
          <stop offset="100%" stopColor={MEMBERA.ink} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1080" height="1350" fill={MEMBERA.ink} />
      <rect width="1080" height="1350" fill="url(#bg06-glow)" />
      <rect x="0" y={horizonY} width="1080" height={1350 - horizonY} fill="url(#bg06-floor)" />
      {/* Garis radial perspektif */}
      {rays.map((r) => (
        <line
          key={r}
          x1={vpX + r * 32}
          y1={horizonY}
          x2={vpX + r * 280}
          y2="1350"
          stroke={MEMBERA.mint}
          strokeOpacity="0.22"
          strokeWidth="1.6"
        />
      ))}
      {/* Garis kedalaman horizontal */}
      {hSteps.map((s) => {
        const y = horizonY + s * (1350 - horizonY);
        return (
          <line
            key={s}
            x1="0"
            y1={y}
            x2="1080"
            y2={y}
            stroke={MEMBERA.mint}
            strokeOpacity={0.12 + s * 0.2}
            strokeWidth="1.6"
          />
        );
      })}
      {/* Garis horizon menyala */}
      <rect x="0" y={horizonY - 1} width="1080" height="3" fill="url(#bg06-horizon)" />
    </svg>
  );
};

/* ---------- 07. Isometric Branch Blocks ---------- */
const IsoCube: React.FC<{ cx: number; cy: number; s: number; highlight?: boolean; amber?: boolean }> = ({
  cx,
  cy,
  s,
  highlight,
  amber,
}) => {
  const dx = s * 0.866;
  const dy = s * 0.5;
  const top = `${cx},${cy - s} ${cx + dx},${cy - dy} ${cx},${cy} ${cx - dx},${cy - dy}`;
  const left = `${cx - dx},${cy - dy} ${cx},${cy} ${cx},${cy + s} ${cx - dx},${cy + dy}`;
  const right = `${cx + dx},${cy - dy} ${cx},${cy} ${cx},${cy + s} ${cx + dx},${cy + dy}`;
  return (
    <g>
      <polygon points={left} fill={highlight ? MEMBERA.deepTeal : "#092D2B"} opacity={highlight ? 0.9 : 0.72} />
      <polygon points={right} fill={highlight ? MEMBERA.forest : "#0B3B38"} opacity={highlight ? 0.72 : 0.65} />
      <polygon
        points={top}
        fill={amber ? MEMBERA.amber : highlight ? MEMBERA.emerald : MEMBERA.deepTeal}
        opacity={amber ? 0.25 : highlight ? 0.42 : 0.78}
      />
      <polygon
        points={top}
        fill="none"
        stroke={amber ? MEMBERA.amber : MEMBERA.mint}
        strokeOpacity={amber ? 0.75 : highlight ? 0.65 : 0.24}
        strokeWidth={amber || highlight ? 2.4 : 1.5}
      />
      <polyline
        points={`${cx - dx},${cy - dy} ${cx - dx},${cy + dy} ${cx},${cy + s} ${cx + dx},${cy + dy} ${cx + dx},${cy - dy}`}
        fill="none"
        stroke="#156B63"
        strokeOpacity="0.5"
        strokeWidth="1.4"
      />
    </g>
  );
};

const BgIsometricBlocks: React.FC = () => {
  const s = 112;
  const dx = s * 0.866;
  const dy = s * 0.5;
  const base = { x: 835, y: 1055 };
  const cubes: { gx: number; gy: number; gz: number; highlight?: boolean; amber?: boolean }[] = [
    { gx: -2, gy: 0, gz: 0 },
    { gx: -1, gy: -1, gz: 0 },
    { gx: 0, gy: -2, gz: 0 },
    { gx: -1, gy: 0, gz: 0 },
    { gx: 0, gy: -1, gz: 0, highlight: true },
    { gx: 1, gy: -2, gz: 0 },
    { gx: -2, gy: 1, gz: 0 },
    { gx: 0, gy: 0, gz: 0 },
    { gx: 1, gy: -1, gz: 0 },
    { gx: 0, gy: -1, gz: 1, amber: true },
    { gx: 1, gy: 0, gz: 0 },
    { gx: -1, gy: 1, gz: 0, highlight: true },
  ];
  return (
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <defs>
        <radialGradient id="bg07-glow" cx="80%" cy="78%" r="48%">
          <stop offset="0%" stopColor={MEMBERA.emerald} stopOpacity="0.2" />
          <stop offset="100%" stopColor={MEMBERA.ink} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1080" height="1350" fill={MEMBERA.ink} />
      <rect width="1080" height="1350" fill="url(#bg07-glow)" />
      {cubes.map((c, i) => {
        const cx = base.x + (c.gx - c.gy) * dx;
        const cy = base.y + (c.gx + c.gy) * dy - c.gz * s;
        return <IsoCube key={i} cx={cx} cy={cy} s={s} highlight={c.highlight} amber={c.amber} />;
      })}
    </svg>
  );
};

/* ---------- 08. Signal Trace Lines ---------- */
const BgCircuitTrace: React.FC = () => (
  <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
    <defs>
      <radialGradient id="bg08-amber" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={MEMBERA.amber} stopOpacity="0.45" />
        <stop offset="100%" stopColor={MEMBERA.amber} stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="1080" height="1350" fill={MEMBERA.ink} />
    {/* Jalur skematik kanan & bawah */}
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 1080 280 L 940 280 L 860 360 L 860 540" stroke="#0F5C58" strokeWidth="3" />
      <path d="M 1080 340 L 970 340 L 910 400 L 910 740 L 790 860 L 790 1060" stroke={MEMBERA.emerald} strokeOpacity="0.55" strokeWidth="3" />
      <path d="M 1080 820 L 920 820 L 840 900 L 660 900 L 580 980 L 580 1350" stroke={MEMBERA.mint} strokeOpacity="0.38" strokeWidth="2.5" />
      <path d="M 1080 940 L 880 940 L 740 1080 L 340 1080 L 260 1160 L 0 1160" stroke="#0F5C58" strokeWidth="3" />
      <path d="M 1080 1040 L 940 1040 L 860 1120 L 480 1120 L 400 1200 L 400 1350" stroke={MEMBERA.emerald} strokeOpacity="0.42" strokeWidth="2.5" />
      <path d="M 140 1350 L 140 1230 L 210 1160" stroke={MEMBERA.mint} strokeOpacity="0.28" strokeWidth="2" />
    </g>
    {/* Node terminal Mint */}
    {[
      [860, 540],
      [790, 1060],
      [660, 900],
      [340, 1080],
    ].map(([cx, cy], i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r="14" fill={MEMBERA.ink} stroke={MEMBERA.mint} strokeWidth="3" strokeOpacity="0.65" />
        <circle cx={cx} cy={cy} r="5" fill={MEMBERA.mint} />
      </g>
    ))}
    {/* Satu node fokus Amber */}
    <circle cx="910" cy="740" r="46" fill="url(#bg08-amber)" />
    <circle cx="910" cy="740" r="14" fill={MEMBERA.ink} stroke={MEMBERA.amber} strokeWidth="3.5" />
    <circle cx="910" cy="740" r="5.5" fill={MEMBERA.amber} />
  </svg>
);

/* ---------- 09. Emerald Horizon Glow ---------- */
const BgAuroraHorizon: React.FC = () => (
  <>
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <defs>
        <radialGradient id="bg09-outer" cx="50%" cy="108%" r="74%">
          <stop offset="0%" stopColor={MEMBERA.mint} stopOpacity="0.62" />
          <stop offset="30%" stopColor={MEMBERA.emerald} stopOpacity="0.42" />
          <stop offset="60%" stopColor={MEMBERA.deepTeal} stopOpacity="0.3" />
          <stop offset="100%" stopColor={MEMBERA.ink} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="bg09-top" cx="85%" cy="8%" r="42%">
          <stop offset="0%" stopColor={MEMBERA.deepTeal} stopOpacity="0.48" />
          <stop offset="100%" stopColor={MEMBERA.ink} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1080" height="1350" fill={MEMBERA.ink} />
      <rect width="1080" height="1350" fill="url(#bg09-top)" />
      <rect width="1080" height="1350" fill="url(#bg09-outer)" />
      {/* Busur horizon tipis menyala */}
      <ellipse
        cx="540"
        cy="1475"
        rx="820"
        ry="345"
        fill={MEMBERA.ink}
        stroke={MEMBERA.mint}
        strokeOpacity="0.72"
        strokeWidth="4"
      />
    </svg>
    <GrainLayer id="bg09-grain" opacity={0.055} />
  </>
);

/* ---------- 10. Amber Eclipse Rim ---------- */
const BgAmberEclipse: React.FC = () => (
  <>
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <defs>
        <radialGradient id="bg10-corona" cx="84%" cy="22%" r="58%">
          <stop offset="46%" stopColor={MEMBERA.amber} stopOpacity="0.78" />
          <stop offset="56%" stopColor={MEMBERA.emerald} stopOpacity="0.34" />
          <stop offset="76%" stopColor={MEMBERA.deepTeal} stopOpacity="0.2" />
          <stop offset="100%" stopColor={MEMBERA.ink} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="bg10-core" cx="50%" cy="50%" r="50%">
          <stop offset="82%" stopColor="#041817" />
          <stop offset="100%" stopColor={MEMBERA.ink} />
        </radialGradient>
        <radialGradient id="bg10-bottom" cx="15%" cy="95%" r="55%">
          <stop offset="0%" stopColor={MEMBERA.deepTeal} stopOpacity="0.52" />
          <stop offset="100%" stopColor={MEMBERA.ink} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1080" height="1350" fill={MEMBERA.ink} />
      <rect width="1080" height="1350" fill="url(#bg10-bottom)" />
      <rect width="1080" height="1350" fill="url(#bg10-corona)" />
      {/* Piringan gerhana gelap */}
      <circle cx="940" cy="270" r="395" fill="url(#bg10-core)" />
      {/* Rim tipis Amber di sisi kiri bawah gerhana */}
      <path
        d="M 565 395 A 396 396 0 0 0 1055 648"
        fill="none"
        stroke={MEMBERA.amber}
        strokeOpacity="0.88"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
    <GrainLayer id="bg10-grain" opacity={0.05} />
  </>
);

/* ---------- 11. Overhead Studio Spotlight ---------- */
const BgSpotlightCone: React.FC = () => (
  <>
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <defs>
        <linearGradient id="bg11-beam" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor={MEMBERA.mint} stopOpacity="0.34" />
          <stop offset="40%" stopColor={MEMBERA.emerald} stopOpacity="0.14" />
          <stop offset="88%" stopColor={MEMBERA.deepTeal} stopOpacity="0.06" />
          <stop offset="100%" stopColor={MEMBERA.ink} stopOpacity="0" />
        </linearGradient>
        <radialGradient id="bg11-pool" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={MEMBERA.emerald} stopOpacity="0.26" />
          <stop offset="100%" stopColor={MEMBERA.ink} stopOpacity="0" />
        </radialGradient>
        <filter id="bg11-blur" x="-45%" y="-30%" width="190%" height="190%">
          <feGaussianBlur stdDeviation="46" />
        </filter>
      </defs>
      <rect width="1080" height="1350" fill="#041716" />
      {/* Sumber lampu studio tipis di puncak */}
      <rect x="400" y="-6" width="280" height="12" rx="6" fill={MEMBERA.mint} opacity="0.7" />
      {/* Kerucut sorotan */}
      <polygon points="410,0 670,0 1080,1420 0,1420" fill="url(#bg11-beam)" filter="url(#bg11-blur)" />
      <polygon points="465,0 615,0 860,1380 220,1380" fill="url(#bg11-beam)" opacity="0.55" filter="url(#bg11-blur)" />
      {/* Genangan cahaya di lantai */}
      <ellipse cx="540" cy="1240" rx="460" ry="90" fill="url(#bg11-pool)" />
    </svg>
    <GrainLayer id="bg11-grain" opacity={0.05} />
  </>
);

/* ---------- 12. Diagonal Duotone Split ---------- */
const BgSplitDuotone: React.FC = () => (
  <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
    <defs>
      <linearGradient id="bg12-lower" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={MEMBERA.deepTeal} />
        <stop offset="100%" stopColor="#022E2D" />
      </linearGradient>
      <linearGradient id="bg12-seam" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor={MEMBERA.emerald} stopOpacity="0.3" />
        <stop offset="50%" stopColor={MEMBERA.mint} stopOpacity="0.88" />
        <stop offset="100%" stopColor={MEMBERA.amber} stopOpacity="0.65" />
      </linearGradient>
    </defs>
    {/* Bagian atas: Ink murni */}
    <rect width="1080" height="1350" fill={MEMBERA.ink} />
    {/* Bagian bawah-kanan: Deep Teal */}
    <polygon points="0,1040 1080,460 1080,1350 0,1350" fill="url(#bg12-lower)" />
    {/* Garis bayangan lembut sejajar */}
    <line x1="0" y1="1056" x2="1080" y2="476" stroke="#031413" strokeOpacity="0.6" strokeWidth="18" />
    {/* Garis cahaya pemisah */}
    <line x1="0" y1="1040" x2="1080" y2="460" stroke="url(#bg12-seam)" strokeWidth="4" />
    {/* Garis gema sekunder tipis */}
    <line x1="0" y1="1072" x2="1080" y2="492" stroke={MEMBERA.mint} strokeOpacity="0.16" strokeWidth="1.5" />
  </svg>
);

/* ---------- 13. Topographic Elevation ---------- */
const BgTopographicContours: React.FC = () => {
  const rings = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  return (
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <rect width="1080" height="1350" fill={MEMBERA.ink} />
      <g fill="none">
        {rings.map((i) => {
          const scale = 0.24 + i * 0.115;
          const isKey = i === 4;
          return (
            <path
              key={i}
              transform={`translate(930, 1140) scale(${scale}) translate(-930, -1140)`}
              d="M 380 1180 C 320 920, 560 660, 820 620 C 1080 580, 1340 760, 1380 1020 C 1420 1280, 1200 1560, 900 1580 C 600 1600, 440 1440, 380 1180 Z"
              stroke={isKey ? MEMBERA.mint : "#19857A"}
              strokeOpacity={isKey ? 0.62 : 0.32 + (i % 3) * 0.08}
              strokeWidth={isKey ? 3.2 / scale : 2.2 / scale}
            />
          );
        })}
        {/* Kontur sekunder samar di kiri atas */}
        {[0, 1, 2, 3].map((i) => {
          const s = 0.28 + i * 0.13;
          return (
            <path
              key={`tl-${i}`}
              transform={`translate(90, 120) scale(${s}) translate(-90, -120)`}
              d="M -260 120 C -220 -120, 100 -240, 320 -80 C 540 80, 460 360, 180 420 C -100 480, -300 360, -260 120 Z"
              stroke="#147369"
              strokeOpacity="0.34"
              strokeWidth={2 / s}
            />
          );
        })}
      </g>
      <circle cx="886" cy="830" r="5" fill={MEMBERA.amber} opacity="0.9" />
      <text x="900" y="836" fill={MEMBERA.mint} fillOpacity="0.72" fontSize="19" fontWeight="700" fontFamily="monospace">
        +420M
      </text>
    </svg>
  );
};

/* ---------- 14. Cadence Pulse Waves ---------- */
const BgPulseWaveform: React.FC = () => {
  const layers = [
    { dy: 0, fill: MEMBERA.deepTeal, op: 0.48, stroke: MEMBERA.mint, sOp: 0.55, sw: 3 },
    { dy: 55, fill: MEMBERA.forest, op: 0.24, stroke: MEMBERA.emerald, sOp: 0.42, sw: 2 },
    { dy: 115, fill: MEMBERA.deepTeal, op: 0.55, stroke: MEMBERA.mint, sOp: 0.22, sw: 1.5 },
    { dy: 175, fill: "#052624", op: 0.85, stroke: MEMBERA.amber, sOp: 0.35, sw: 2 },
  ];
  return (
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <rect width="1080" height="1350" fill={MEMBERA.ink} />
      {layers.map((l, idx) => {
        const y0 = 920 + l.dy;
        const d = `M -20 ${y0} C 160 ${y0 - 110 + idx * 18}, 290 ${y0 + 95}, 480 ${y0 - 45} C 670 ${y0 - 175 + idx * 24}, 830 ${y0 + 110}, 1100 ${y0 - 30}`;
        return (
          <g key={idx}>
            <path d={`${d} L 1100 1380 L -20 1380 Z`} fill={l.fill} opacity={l.op} />
            <path d={d} fill="none" stroke={l.stroke} strokeOpacity={l.sOp} strokeWidth={l.sw} />
          </g>
        );
      })}
      {/* Penanda ritme vertikal halus */}
      {Array.from({ length: 17 }, (_, i) => {
        const x = 88 + i * 56;
        const h = i % 4 === 0 ? 28 : 14;
        return (
          <line
            key={i}
            x1={x}
            y1={1228 - h}
            x2={x}
            y2={1228}
            stroke={i === 12 ? MEMBERA.amber : MEMBERA.mint}
            strokeOpacity={i === 12 ? 0.8 : 0.28}
            strokeWidth="2.5"
          />
        );
      })}
    </svg>
  );
};

/* ---------- 15. Precision Radar Rings ---------- */
const BgConcentricRadar: React.FC = () => {
  const cx = 940;
  const cy = 1140;
  const radii = [160, 290, 420, 560, 710, 870];
  return (
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <defs>
        <linearGradient id="bg15-sweep" x1="100%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor={MEMBERA.emerald} stopOpacity="0.26" />
          <stop offset="100%" stopColor={MEMBERA.mint} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1080" height="1350" fill={MEMBERA.ink} />
      {/* Sapuan sektor radar */}
      <path d={`M ${cx} ${cy} L ${cx - 640} ${cy - 440} A 780 780 0 0 1 ${cx - 180} ${cy - 760} Z`} fill="url(#bg15-sweep)" />
      {/* Cincin konsentris */}
      {radii.map((r, i) => (
        <circle
          key={r}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={i === 2 ? MEMBERA.mint : "#136860"}
          strokeOpacity={i === 2 ? 0.36 : 0.34 - i * 0.03}
          strokeWidth={i === 2 ? 2.5 : 1.6}
          strokeDasharray={i % 2 === 1 ? "10 14" : undefined}
        />
      ))}
      {/* Garis sumbu radial */}
      {[180, 210, 240, 270].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={cx}
            y1={cy}
            x2={cx + Math.cos(rad) * 920}
            y2={cy + Math.sin(rad) * 920}
            stroke="#0F5C58"
            strokeOpacity="0.38"
            strokeWidth="1.5"
          />
        );
      })}
      {/* Satu busur fokus Amber */}
      <path
        d={`M ${cx - 420 * 0.866} ${cy - 420 * 0.5} A 420 420 0 0 1 ${cx - 420 * 0.5} ${cy - 420 * 0.866}`}
        fill="none"
        stroke={MEMBERA.amber}
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.82"
      />
      <circle cx={cx} cy={cy} r="10" fill={MEMBERA.mint} opacity="0.8" />
    </svg>
  );
};

/* ---------- 16. Sporty Halftone Matrix ---------- */
const BgHalftoneWave: React.FC = () => {
  const dots: React.ReactNode[] = [];
  const step = 36;
  for (let row = 0; row < 38; row++) {
    for (let col = 0; col < 30; col++) {
      const x = 18 + col * step;
      const y = 18 + row * step;
      // Fokus gelombang di sudut kanan-bawah & pinggir kanan, jaga kiri-atas bersih
      const nx = x / 1080;
      const ny = y / 1350;
      const diag = nx * 0.62 + ny * 0.78 - 0.52;
      if (diag <= 0) continue;
      const wave = 0.5 + 0.5 * Math.sin(nx * 5.8 - ny * 4.4);
      const r = Math.min(10.5, diag * (3.5 + wave * 9.5));
      if (r < 1.3) continue;
      const isCrest = r > 7.4;
      dots.push(
        <circle
          key={`${row}-${col}`}
          cx={x}
          cy={y}
          r={Number(r.toFixed(2))}
          fill={isCrest ? MEMBERA.mint : MEMBERA.emerald}
          fillOpacity={isCrest ? 0.34 : 0.24}
        />,
      );
    }
  }
  return (
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <rect width="1080" height="1350" fill={MEMBERA.ink} />
      {dots}
    </svg>
  );
};

/* ---------- 17. Technical Spec Frame ---------- */
const BgBrutalistFrame: React.FC = () => (
  <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
    <rect width="1080" height="1350" fill={MEMBERA.ink} />
    {/* Blok geometris asimetris di tepi bawah-kanan */}
    <rect x="640" y="1090" width="404" height="224" fill={MEMBERA.deepTeal} opacity="0.55" />
    {/* Bingkai luar presisi */}
    <rect x="36" y="36" width="1008" height="1278" fill="none" stroke="#136860" strokeOpacity="0.65" strokeWidth="2" />
    {/* Siku bracket tegas di 4 sudut */}
    <g fill="none" stroke={MEMBERA.mint} strokeWidth="5" strokeOpacity="0.72">
      <polyline points="36,100 36,36 100,36" />
      <polyline points="980,36 1044,36 1044,100" />
      <polyline points="36,1250 36,1314 100,1314" />
      <polyline points="980,1314 1044,1314 1044,1250" />
    </g>
    {/* Aksen blok kode teknis di margin kanan */}
    <g transform="translate(1018, 490)">
      {[0, 14, 24, 42, 52, 66, 86, 98].map((y, idx) => (
        <rect
          key={y}
          x="0"
          y={y}
          width="10"
          height={idx % 2 === 0 ? 8 : 4}
          fill={idx === 3 ? MEMBERA.amber : MEMBERA.mint}
          opacity={idx === 3 ? 0.9 : 0.4}
        />
      ))}
    </g>
    <text
      x="1024"
      y="445"
      fill="#4D8E82"
      fontSize="16"
      fontWeight="700"
      letterSpacing="3"
      fontFamily="monospace"
      transform="rotate(-90 1024 445)"
    >
      MBR // SPEC.04
    </text>
  </svg>
);

/* ---------- 18. Oversized Ghost Number ---------- */
const BgGiantTypoGhost: React.FC<{ index: number }> = ({ index }) => {
  const num = String(index).padStart(2, "0");
  return (
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <defs>
        <linearGradient id="bg18-num" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={MEMBERA.deepTeal} stopOpacity="0.58" />
          <stop offset="100%" stopColor={MEMBERA.ink} stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <rect width="1080" height="1350" fill={MEMBERA.ink} />
      {/* Angka raksasa terpotong di kanan bawah */}
      <text
        x="1088"
        y="1285"
        textAnchor="end"
        fontSize="730"
        fontWeight="900"
        letterSpacing="-40"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fill="url(#bg18-num)"
        stroke={MEMBERA.mint}
        strokeOpacity="0.32"
        strokeWidth="3.5"
      >
        {num}
      </text>
      {/* Ghost wordmark vertikal di tepi kanan atas (terpisah bersih dari angka) */}
      <text
        x="1012"
        y="400"
        textAnchor="middle"
        fontSize="58"
        fontWeight="800"
        letterSpacing="18"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fill="none"
        stroke="#1B7E74"
        strokeOpacity="0.48"
        strokeWidth="2.2"
        transform="rotate(-90 1012 400)"
      >
        MEMBERA
      </text>
    </svg>
  );
};

/* ---------- 19. Athletic Track Stripes ---------- */
const BgDiagonalStripes: React.FC = () => (
  <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
    <rect width="1080" height="1350" fill={MEMBERA.ink} />
    {/* Grup pita olahraga di kanan bawah */}
    <g transform="translate(520, 860) rotate(-38)">
      <rect x="-120" y="0" width="900" height="92" fill={MEMBERA.deepTeal} opacity="0.88" />
      <rect x="-120" y="114" width="900" height="58" fill={MEMBERA.forest} opacity="0.52" />
      <rect x="-120" y="192" width="900" height="16" fill={MEMBERA.amber} opacity="0.72" />
      <rect x="-120" y="228" width="900" height="110" fill={MEMBERA.deepTeal} opacity="0.58" />
      <rect x="-120" y="360" width="900" height="40" fill={MEMBERA.emerald} opacity="0.22" />
    </g>
    {/* Counter-accent tipis di sudut kanan atas */}
    <g transform="translate(880, -40) rotate(-38)">
      <rect x="0" y="0" width="420" height="24" fill={MEMBERA.deepTeal} opacity="0.85" />
      <rect x="0" y="38" width="420" height="8" fill={MEMBERA.mint} opacity="0.35" />
    </g>
  </svg>
);

/* ---------- 20. Layered Glass Shards ---------- */
const BgGlassShards: React.FC = () => (
  <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
    <defs>
      <linearGradient id="bg20-pane1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={MEMBERA.emerald} stopOpacity="0.22" />
        <stop offset="100%" stopColor={MEMBERA.deepTeal} stopOpacity="0.06" />
      </linearGradient>
      <linearGradient id="bg20-pane2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={MEMBERA.mint} stopOpacity="0.18" />
        <stop offset="100%" stopColor={MEMBERA.deepTeal} stopOpacity="0.28" />
      </linearGradient>
      <linearGradient id="bg20-edge" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={MEMBERA.mint} stopOpacity="0.6" />
        <stop offset="50%" stopColor={MEMBERA.emerald} stopOpacity="0.18" />
        <stop offset="100%" stopColor={MEMBERA.mint} stopOpacity="0" />
      </linearGradient>
    </defs>
    <rect width="1080" height="1350" fill={MEMBERA.ink} />
    {/* Lapisan kaca 1 (belakang) */}
    <g transform="translate(590, 520) rotate(-14)">
      <rect width="620" height="440" rx="44" fill="url(#bg20-pane1)" stroke="url(#bg20-edge)" strokeWidth="2.5" />
    </g>
    {/* Lapisan kaca 2 (tengah) */}
    <g transform="translate(460, 740) rotate(-14)">
      <rect width="680" height="480" rx="48" fill="url(#bg20-pane2)" stroke="url(#bg20-edge)" strokeWidth="3" />
    </g>
    {/* Lapisan kaca 3 (depan-bawah) */}
    <g transform="translate(710, 960) rotate(-14)">
      <rect width="540" height="360" rx="40" fill={MEMBERA.deepTeal} fillOpacity="0.48" stroke={MEMBERA.amber} strokeOpacity="0.38" strokeWidth="2.5" />
    </g>
  </svg>
);

/* ---------- 21–24. Bespoke Photo / 3D Tactile Art ---------- */
const BgImagePlate: React.FC<{
  asset: string;
  veil: string;
  imgOpacity?: number;
}> = ({ asset, veil, imgOpacity = 0.92 }) => (
  <>
    <AbsoluteFill style={{ background: MEMBERA.ink }} />
    <Img
      src={staticFile(asset)}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        opacity: imgOpacity,
      }}
    />
    {/* Lapisan pengunci kontras agar teks Cream/Mint selalu mudah dibaca */}
    <AbsoluteFill style={{ background: veil }} />
  </>
);

export const CarouselBackground: React.FC<{
  id?: DarkBackgroundId;
  t: CarouselTheme;
  index?: number;
}> = ({ id = "watermark-classic", t, index = 1 }) => {
  // Untuk mode terang, tetap gunakan watermark classic sementara sampai koleksi terang diminta
  if (t.marker && id !== "watermark-classic") {
    return <BgWatermarkClassic t={t} />;
  }

  switch (id) {
    case "watermark-classic":
      return <BgWatermarkClassic t={t} />;
    case "ribbon-sweep":
      return <BgRibbonSweep />;
    case "kinetic-chevrons":
      return <BgKineticChevrons />;
    case "monogram-tile":
      return <BgMonogramTile />;
    case "swiss-columns":
      return <BgSwissColumns />;
    case "perspective-floor":
      return <BgPerspectiveFloor />;
    case "isometric-blocks":
      return <BgIsometricBlocks />;
    case "circuit-trace":
      return <BgCircuitTrace />;
    case "aurora-horizon":
      return <BgAuroraHorizon />;
    case "amber-eclipse":
      return <BgAmberEclipse />;
    case "spotlight-cone":
      return <BgSpotlightCone />;
    case "split-duotone":
      return <BgSplitDuotone />;
    case "topographic-contours":
      return <BgTopographicContours />;
    case "pulse-waveform":
      return <BgPulseWaveform />;
    case "concentric-radar":
      return <BgConcentricRadar />;
    case "halftone-wave":
      return <BgHalftoneWave />;
    case "brutalist-frame":
      return <BgBrutalistFrame />;
    case "giant-typo-ghost":
      return <BgGiantTypoGhost index={index} />;
    case "diagonal-stripes":
      return <BgDiagonalStripes />;
    case "glass-shards":
      return <BgGlassShards />;
    case "photo-gym-floor":
      return (
        <BgImagePlate
          asset="brands/membera/backgrounds/21-gym-floor.png"
          veil="linear-gradient(160deg, rgba(6,32,30,0.48) 0%, rgba(6,32,30,0.16) 50%, rgba(6,32,30,0.06) 76%, rgba(6,32,30,0.58) 100%)"
          imgOpacity={0.96}
        />
      );
    case "art-obsidian-ribbon":
      return (
        <BgImagePlate
          asset="brands/membera/backgrounds/22-obsidian-ribbon.png"
          veil="linear-gradient(165deg, rgba(6,32,30,0.36) 0%, rgba(6,32,30,0.08) 52%, rgba(6,32,30,0.0) 76%, rgba(6,32,30,0.48) 100%)"
          imgOpacity={0.98}
        />
      );
    case "art-fluted-concrete":
      return (
        <BgImagePlate
          asset="brands/membera/backgrounds/23-fluted-concrete.png"
          veil="linear-gradient(180deg, rgba(6,32,30,0.82) 0%, rgba(6,32,30,0.12) 15%, rgba(6,32,30,0.06) 84%, rgba(6,32,30,0.84) 100%), linear-gradient(110deg, rgba(6,32,30,0.45) 0%, rgba(6,32,30,0.14) 55%, rgba(6,32,30,0.0) 100%)"
          imgOpacity={0.98}
        />
      );
    case "photo-studio-beams":
      return (
        <BgImagePlate
          asset="brands/membera/backgrounds/24-studio-beams.png"
          veil="linear-gradient(165deg, rgba(6,32,30,0.38) 0%, rgba(6,32,30,0.08) 55%, rgba(6,32,30,0.45) 100%)"
          imgOpacity={0.98}
        />
      );
    case "photo-barbell-plates":
      return (
        <BgImagePlate
          asset="brands/membera/backgrounds/25-barbell-plates.png"
          veil="linear-gradient(160deg, rgba(6,32,30,0.34) 0%, rgba(6,32,30,0.06) 56%, rgba(6,32,30,0.48) 100%)"
          imgOpacity={0.98}
        />
      );
    case "photo-kettlebell-floor":
      return (
        <BgImagePlate
          asset="brands/membera/backgrounds/26-kettlebell-floor.png"
          veil="linear-gradient(180deg, rgba(6,32,30,0.46) 0%, rgba(6,32,30,0.14) 55%, rgba(6,32,30,0.06) 80%, rgba(6,32,30,0.52) 100%)"
          imgOpacity={0.98}
        />
      );
    case "photo-cable-stack":
      return (
        <BgImagePlate
          asset="brands/membera/backgrounds/27-cable-stack.png"
          veil="linear-gradient(180deg, rgba(6,32,30,0.82) 0%, rgba(6,32,30,0.12) 16%, rgba(6,32,30,0.04) 84%, rgba(6,32,30,0.68) 100%), linear-gradient(105deg, rgba(6,32,30,0.38) 0%, rgba(6,32,30,0.08) 55%, rgba(6,32,30,0.0) 100%)"
          imgOpacity={0.98}
        />
      );
    case "photo-boxing-bag":
      return (
        <BgImagePlate
          asset="brands/membera/backgrounds/28-boxing-bag.png"
          veil="linear-gradient(115deg, rgba(6,32,30,0.42) 0%, rgba(6,32,30,0.12) 55%, rgba(6,32,30,0.04) 100%), linear-gradient(180deg, rgba(6,32,30,0.45) 0%, rgba(6,32,30,0) 18%, rgba(6,32,30,0) 84%, rgba(6,32,30,0.58) 100%)"
          imgOpacity={0.98}
        />
      );
    case "photo-gym-corridor":
      return (
        <BgImagePlate
          asset="brands/membera/backgrounds/29-gym-corridor.png"
          veil="linear-gradient(180deg, rgba(6,32,30,0.88) 0%, rgba(6,32,30,0.58) 38%, rgba(6,32,30,0.12) 66%, rgba(6,32,30,0.62) 100%), linear-gradient(108deg, rgba(6,32,30,0.62) 0%, rgba(6,32,30,0.18) 54%, rgba(6,32,30,0.0) 100%)"
          imgOpacity={0.98}
        />
      );
    case "photo-frontdesk-counter":
      return (
        <BgImagePlate
          asset="brands/membera/backgrounds/30-frontdesk-counter.png"
          veil="linear-gradient(175deg, rgba(6,32,30,0.44) 0%, rgba(6,32,30,0.12) 52%, rgba(6,32,30,0.04) 80%, rgba(6,32,30,0.56) 100%)"
          imgOpacity={0.98}
        />
      );
    case "photo-smart-lockers":
      return (
        <BgImagePlate
          asset="brands/membera/backgrounds/31-smart-lockers.png"
          veil="linear-gradient(180deg, rgba(6,32,30,0.84) 0%, rgba(6,32,30,0.54) 38%, rgba(6,32,30,0.06) 62%, rgba(6,32,30,0.04) 84%, rgba(6,32,30,0.68) 100%)"
          imgOpacity={0.98}
        />
      );
    case "photo-ribbed-glass":
      return (
        <BgImagePlate
          asset="brands/membera/backgrounds/32-ribbed-glass.png"
          veil="linear-gradient(180deg, rgba(6,32,30,0.56) 0%, rgba(6,32,30,0.08) 18%, rgba(6,32,30,0.04) 84%, rgba(6,32,30,0.62) 100%)"
          imgOpacity={0.98}
        />
      );
    case "photo-curved-mesh":
      return (
        <BgImagePlate
          asset="brands/membera/backgrounds/33-arch-curved-mesh.png"
          veil="linear-gradient(180deg, rgba(6,32,30,0.58) 0%, rgba(6,32,30,0.16) 28%, rgba(6,32,30,0.06) 76%, rgba(6,32,30,0.52) 100%)"
          imgOpacity={0.98}
        />
      );
    case "photo-spiral-well":
      return (
        <BgImagePlate
          asset="brands/membera/backgrounds/34-arch-spiral-well.png"
          veil="linear-gradient(175deg, rgba(6,32,30,0.78) 0%, rgba(6,32,30,0.44) 40%, rgba(6,32,30,0.14) 70%, rgba(6,32,30,0.64) 100%)"
          imgOpacity={0.96}
        />
      );
    case "photo-amber-tunnel":
      return (
        <BgImagePlate
          asset="brands/membera/backgrounds/35-arch-amber-tunnel.png"
          veil="linear-gradient(180deg, rgba(6,32,30,0.9) 0%, rgba(6,32,30,0.62) 38%, rgba(6,32,30,0.14) 68%, rgba(6,32,30,0.58) 100%)"
          imgOpacity={0.96}
        />
      );
    case "photo-teal-gallery":
      return (
        <BgImagePlate
          asset="brands/membera/backgrounds/36-arch-teal-gallery.png"
          veil="linear-gradient(180deg, rgba(6,32,30,0.92) 0%, rgba(6,32,30,0.68) 42%, rgba(6,32,30,0.14) 72%, rgba(6,32,30,0.64) 100%)"
          imgOpacity={0.96}
        />
      );
  }
};
