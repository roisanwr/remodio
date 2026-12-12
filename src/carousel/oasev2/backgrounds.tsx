import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { OASEV2_SKY_JUZ as T } from "../../design-system/brand-oasev2";

export type OaseV2BgFamily =
  | "Brand & Atmospheric"
  | "Architectural Tech"
  | "Sacred Islamic Geometry"
  | "Photo: Islamic Architecture"
  | "Photo: White Mosque Architecture"
  | "Photo: Islamic Serenity"
  | "Photo: 3D Studio Glass"
  | "Photo: Modern Study Light";

export type OaseV2BgMeta = {
  id: OaseV2BgId;
  code: string;
  name: string;
  family: OaseV2BgFamily;
  bestFor: string;
  sampleHeadline: string;
  sampleBody: string;
};

export const OASEV2_BACKGROUNDS = [
  {
    id: "sky-oase-horizon",
    code: "01",
    name: "Sky Oase Horizon",
    family: "Brand & Atmospheric",
    bestFor: "Cover utama, visi pondok, & slide edukasi yang tenang",
    sampleHeadline: "Jago IT,\ntetap **jago ngaji.**",
    sampleBody: "Dua kekuatan yang berjalan beriringan di satu lingkungan pondok.",
  },
  {
    id: "sky-swiss-circuit",
    code: "02",
    name: "Swiss Circuit Grid",
    family: "Architectural Tech",
    bestFor: "Pilar Teknologi, kurikulum IT, & poin terstruktur",
    sampleHeadline: "Bukan sekadar\n**pengguna.**",
    sampleBody: "Santri dibina menjadi pencipta karya teknologi yang bermanfaat.",
  },
  {
    id: "photo-sunlit-mihrab",
    code: "03",
    name: "Sunlit Mihrab Plaster",
    family: "Photo: Islamic Architecture",
    bestFor: "Pilar Agama, adab penuntut ilmu, & muhasabah harian",
    sampleHeadline: "Ilmu kuat,\n**adab terjaga.**",
    sampleBody: "Rutinitas tahfidz dan pembinaan adab menjadi pondasi setiap hari.",
  },
  {
    id: "photo-sky-glass",
    code: "04",
    name: "Frosted Sky Studio",
    family: "Photo: 3D Studio Glass",
    bestFor: "Pilar Marketing, karya santri, & pengumuman modern",
    sampleHeadline: "Belajar terarah,\n**siap berkarya.**",
    sampleBody: "Kurikulum proyek nyata dari dasar sampai siap terjun ke industri.",
  },
  {
    id: "sky-shamsa-rosette",
    code: "05",
    name: "Radiant Shamsa Rosette",
    family: "Sacred Islamic Geometry",
    bestFor: "Slide dalil, tafakur, & kutipan ulama dengan relief Shamsa 12-sisi",
    sampleHeadline: "Cahaya ilmu,\n**menerangi arah.**",
    sampleBody: "Relief geometri Shamsa 12-sisi klasik dalam nuansa marmer putih & langit pagi.",
  },
  {
    id: "sky-muqarnas-facets",
    code: "06",
    name: "Stepped Muqarnas Vault",
    family: "Sacred Islamic Geometry",
    bestFor: "Slide terstruktur, tahapan belajar, & arsitektur ilmu bertingkat",
    sampleHeadline: "Pondasi kokoh,\n**langkah terukur.**",
    sampleBody: "Geometri Muqarnas 3D bertingkat dengan bayangan cahaya pagi yang presisi.",
  },
  {
    id: "photo-sunlit-mashrabiya",
    code: "07",
    name: "Sunlit Mashrabiya Shadow",
    family: "Photo: Islamic Architecture",
    bestFor: "Slide dalil Al-Qur'an, hadits, & renungan adab harian",
    sampleHeadline: "Adab dijaga,\n**ilmu berkah.**",
    sampleBody: "Bayangan kisi Islami pagi hari yang tenang untuk kutipan dan muhasabah.",
  },
  {
    id: "photo-minimal-study",
    code: "08",
    name: "Bright Santri Workspace",
    family: "Photo: Modern Study Light",
    bestFor: "Pilar Teknologi, rutinitas belajar, & showcase proyek santri",
    sampleHeadline: "Dari ruang belajar\n**ke karya nyata.**",
    sampleBody: "Suasana belajar modern yang rapi untuk konten literasi digital & IT.",
  },
  {
    id: "photo-white-dome",
    code: "09",
    name: "Pure White Grand Dome",
    family: "Photo: White Mosque Architecture",
    bestFor: "Cover utama pilar Agama, kajian, & pengumuman pondok",
    sampleHeadline: "Ketenangan\n**di rumah ilmu.**",
    sampleBody: "Kubah masjid marmer putih bersih di bawah langit pagi yang lapang.",
  },
  {
    id: "photo-white-colonnade",
    code: "10",
    name: "White Mosque Colonnade",
    family: "Photo: White Mosque Architecture",
    bestFor: "Slide perjalanan santri, kurikulum, & penutup CTA yang agung",
    sampleHeadline: "Satu langkah,\n**menuju manfaat.**",
    sampleBody: "Deretan lengkung masjid serba putih untuk alur cerita dan ajakan penutup.",
  },
  {
    id: "photo-white-mosque-courtyard",
    code: "11",
    name: "White Mosque Reflection",
    family: "Photo: White Mosque Architecture",
    bestFor: "Cover pilar Agama, suasana shalat berjamaah, & pengingat tenang",
    sampleHeadline: "Masjid dekat,\n**hati tenang.**",
    sampleBody: "Lingkungan pondok yang menjaga shalat berjamaah di awal waktu.",
  },
  {
    id: "photo-minimal-sajadah",
    code: "12",
    name: "Sunlit Prayer Mat",
    family: "Photo: Islamic Serenity",
    bestFor: "Slide jeda dari layar, pengingat shalat, & adab harian santri",
    sampleHeadline: "Rehat sejenak,\n**kembali sujud.**",
    sampleBody: "Di tengah padatnya layar dan proyek, shalat tetap jadi jeda terbaik.",
  },
  {
    id: "photo-sunlit-quran",
    code: "13",
    name: "Open Mushaf & Light",
    family: "Photo: Islamic Serenity",
    bestFor: "Slide dalil Al-Qur'an, tahfidz, & rutinitas muroja'ah harian",
    sampleHeadline: "Awali hari\n**dengan Qur'an.**",
    sampleBody: "Halaqah tahfidz dan muroja'ah menjaga kedekatan dengan kalam-Nya.",
  },
  {
    id: "photo-dua-mosque",
    code: "14",
    name: "Quiet Du'a in Mosque",
    family: "Photo: Islamic Serenity",
    bestFor: "Slide muhasabah, doa orang tua, & penutup penuh makna",
    sampleHeadline: "Ikhtiar jalan,\n**doa tak putus.**",
    sampleBody: "Setiap baris kode dan hafalan selalu disertai tawakal kepada Allah.",
  },
] as const;

export type OaseV2BgId = (typeof OASEV2_BACKGROUNDS)[number]["id"];

const SVG_BASE: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  pointerEvents: "none",
};

/* ---------- 01. Sky Oase Horizon (Multi-layer Atmospheric & Ribbon) ---------- */
const BgSkyOaseHorizon: React.FC = () => (
  <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
    <defs>
      {/* Dasar langit pagi bertingkat */}
      <linearGradient id="ov2-01-sky" x1="12%" y1="0%" x2="88%" y2="100%">
        <stop offset="0%" stopColor="#F5FAFF" />
        <stop offset="48%" stopColor="#E6F2FC" />
        <stop offset="100%" stopColor="#CEE5F8" />
      </linearGradient>

      {/* Cahaya matahari pagi lembut di kanan-bawah */}
      <radialGradient id="ov2-01-sun" cx="84%" cy="76%" r="52%">
        <stop offset="0%" stopColor="#F79420" stopOpacity="0.16" />
        <stop offset="42%" stopColor="#9BC7F0" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#E6F2FC" stopOpacity="0" />
      </radialGradient>

      {/* Cahaya putih bersih di kiri atas menjaga area headline lega */}
      <radialGradient id="ov2-01-clean" cx="18%" cy="18%" r="55%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </radialGradient>

      {/* Pita oase lapis belakang */}
      <linearGradient id="ov2-01-rib1" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#9CC5ED" stopOpacity="0.52" />
        <stop offset="55%" stopColor="#5884D8" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#243894" stopOpacity="0.06" />
      </linearGradient>

      {/* Pita oase lapis depan (kaca langit) */}
      <linearGradient id="ov2-01-rib2" x1="15%" y1="100%" x2="95%" y2="10%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
        <stop offset="52%" stopColor="#B9D8F5" stopOpacity="0.46" />
        <stop offset="100%" stopColor="#243894" stopOpacity="0.16" />
      </linearGradient>

      {/* Garis pantulan cobalt halus */}
      <linearGradient id="ov2-01-edge" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#243894" stopOpacity="0" />
        <stop offset="48%" stopColor="#243894" stopOpacity="0.42" />
        <stop offset="86%" stopColor="#FFFFFF" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
      </linearGradient>

      {/* Aksen lengkung cahaya tangerine halus */}
      <linearGradient id="ov2-01-amber" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#F79420" stopOpacity="0" />
        <stop offset="55%" stopColor="#F79420" stopOpacity="0.78" />
        <stop offset="100%" stopColor="#FFB85C" stopOpacity="0" />
      </linearGradient>

      {/* Masker agar grid titik halus hanya hidup di tepi kanan & bawah */}
      <radialGradient id="ov2-01-dotfade" cx="85%" cy="80%" r="62%">
        <stop offset="0%" stopColor="white" stopOpacity="1" />
        <stop offset="100%" stopColor="white" stopOpacity="0" />
      </radialGradient>
      <mask id="ov2-01-dotmask">
        <rect width="1080" height="1350" fill="url(#ov2-01-dotfade)" />
      </mask>
      <pattern id="ov2-01-dots" width="32" height="32" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="3" r="1.5" fill="#243894" fillOpacity="0.16" />
      </pattern>
    </defs>

    <rect width="1080" height="1350" fill="url(#ov2-01-sky)" />
    <rect width="1080" height="1350" fill="url(#ov2-01-clean)" />
    <rect width="1080" height="1350" fill="url(#ov2-01-sun)" />
    <rect width="1080" height="1350" fill="url(#ov2-01-dots)" mask="url(#ov2-01-dotmask)" />

    {/* Cincin horizon Sky Juz konsentris berpusat di kanan bawah */}
    <g fill="none" stroke="#243894">
      <circle cx="980" cy="1120" r="320" strokeOpacity="0.12" strokeWidth="1.8" />
      <circle cx="980" cy="1120" r="490" strokeOpacity="0.10" strokeWidth="1.5" strokeDasharray="10 14" />
      <circle cx="980" cy="1120" r="670" strokeOpacity="0.08" strokeWidth="1.4" />
      <circle cx="980" cy="1120" r="860" strokeOpacity="0.05" strokeWidth="1.2" />
    </g>

    {/* Lapisan pita oase belakang */}
    <path
      d="M 160 1370 C 330 1120, 560 980, 770 845 C 940 735, 1030 610, 1110 470 L 1110 1370 Z"
      fill="url(#ov2-01-rib1)"
    />

    {/* Lapisan pita oase tengah (siluet kubah/tetes air mengalir) */}
    <path
      d="M 330 1370 C 495 1170, 690 1055, 870 920 C 985 832, 1055 745, 1110 640 L 1110 1370 Z"
      fill="url(#ov2-01-rib2)"
    />

    {/* Lengkung kaca tipis bertepi terang */}
    <path
      d="M 160 1370 C 330 1120, 560 980, 770 845 C 940 735, 1030 610, 1110 470"
      fill="none"
      stroke="url(#ov2-01-edge)"
      strokeWidth="3.5"
    />
    <path
      d="M 330 1370 C 495 1170, 690 1055, 870 920 C 985 832, 1055 745, 1110 640"
      fill="none"
      stroke="#FFFFFF"
      strokeOpacity="0.88"
      strokeWidth="3"
    />

    {/* Busur fokus tangerine hangat — 1 aksen terkendali */}
    <path
      d="M 520 1235 C 660 1110, 815 1015, 965 895"
      fill="none"
      stroke="url(#ov2-01-amber)"
      strokeWidth="5.5"
      strokeLinecap="round"
    />

    {/* Aksen tetes cahaya mikro di tepi kanan */}
    <circle cx="965" cy="895" r="7" fill={T.tangerine} opacity="0.92" />
    <circle cx="965" cy="895" r="18" fill={T.tangerine} opacity="0.18" />
  </svg>
);

/* ---------- 02. Swiss Circuit Grid (Precision Tech Editorial) ---------- */
const BgSkySwissCircuit: React.FC = () => {
  const cols = [88, 314, 540, 766, 992];
  const rows = [180, 420, 660, 900, 1140];

  return (
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <defs>
        <linearGradient id="ov2-02-base" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F3F9FE" />
          <stop offset="55%" stopColor="#E6F2FC" />
          <stop offset="100%" stopColor="#D4E8FA" />
        </linearGradient>

        <linearGradient id="ov2-02-glass1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#C8E1F7" stopOpacity="0.44" />
        </linearGradient>

        <linearGradient id="ov2-02-glass2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D7E9FA" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#9DC2EB" stopOpacity="0.28" />
        </linearGradient>

        <linearGradient id="ov2-02-trace" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#243894" stopOpacity="0.08" />
          <stop offset="55%" stopColor="#243894" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#3E67C8" stopOpacity="0.72" />
        </linearGradient>

        {/* Masker grid agar kiri atas super lembut */}
        <linearGradient id="ov2-02-gridmask-g" x1="15%" y1="15%" x2="90%" y2="90%">
          <stop offset="0%" stopColor="white" stopOpacity="0.25" />
          <stop offset="55%" stopColor="white" stopOpacity="0.55" />
          <stop offset="100%" stopColor="white" stopOpacity="1" />
        </linearGradient>
        <mask id="ov2-02-gridmask">
          <rect width="1080" height="1350" fill="url(#ov2-02-gridmask-g)" />
        </mask>
      </defs>

      <rect width="1080" height="1350" fill="url(#ov2-02-base)" />

      {/* Swiss Editorial 4-column architectural hairline grid */}
      <g mask="url(#ov2-02-gridmask)">
        {cols.map((x) => (
          <line key={x} x1={x} y1={76} x2={x} y2={1278} stroke="#243894" strokeOpacity="0.11" strokeWidth="1.3" />
        ))}
        {rows.map((y) => (
          <line key={y} x1={88} y1={y} x2={992} y2={y} stroke="#243894" strokeOpacity="0.09" strokeWidth="1.2" />
        ))}
        {/* Micro-crosshairs di persimpangan bagian bawah & kanan */}
        {[540, 766, 992].map((x) =>
          [660, 900, 1140].map((y) => (
            <g key={`${x}-${y}`} stroke="#243894" strokeOpacity="0.32" strokeWidth="1.6">
              <line x1={x - 7} y1={y} x2={x + 7} y2={y} />
              <line x1={x} y1={y - 7} x2={x} y2={y + 7} />
            </g>
          )),
        )}
      </g>

      {/* Panel kaca arsitektural bertumpuk di kuadran kanan-bawah (menjaga area judul 100% bersih) */}
      <g>
        <rect
          x="600"
          y="760"
          width="392"
          height="320"
          rx="32"
          fill="url(#ov2-02-glass2)"
          stroke="#FFFFFF"
          strokeOpacity="0.78"
          strokeWidth="2"
        />
        <rect
          x="690"
          y="670"
          width="350"
          height="300"
          rx="32"
          fill="url(#ov2-02-glass1)"
          stroke="#B4D3F0"
          strokeWidth="2"
        />
        {/* Garis aksen internal modul */}
        <line x1="730" y1="736" x2="960" y2="736" stroke="#243894" strokeOpacity="0.18" strokeWidth="2" />
        <rect x="730" y="766" width="142" height="16" rx="8" fill="#243894" fillOpacity="0.16" />
        <rect x="730" y="798" width="214" height="14" rx="7" fill="#3E67C8" fillOpacity="0.12" />
        <rect x="730" y="828" width="110" height="14" rx="7" fill="#3E67C8" fillOpacity="0.10" />
      </g>

      {/* Jalur sirkuit presisi 45° terinspirasi logo Oase Ilmu */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Trace utama */}
        <polyline
          points="314,1350 314,1140 434,1020 766,1020 846,940 846,798"
          stroke="url(#ov2-02-trace)"
          strokeWidth="3.5"
        />
        {/* Trace paralel kedua */}
        <polyline
          points="420,1350 420,1176 508,1088 824,1088 920,992 920,860 992,788 992,560"
          stroke="#243894"
          strokeOpacity="0.28"
          strokeWidth="2.4"
        />
        {/* Trace halus atas-kanan */}
        <polyline
          points="992,180 992,330 932,390 932,540"
          stroke="#243894"
          strokeOpacity="0.22"
          strokeWidth="2"
        />
      </g>

      {/* Node terminal sirkuit */}
      <g>
        <circle cx="846" cy="798" r="10" fill="#FFFFFF" stroke={T.accent} strokeWidth="4" />
        <circle cx="932" cy="540" r="7" fill="#FFFFFF" stroke="#3E67C8" strokeWidth="3" />
        <circle cx="434" cy="1020" r="6" fill={T.accent} opacity="0.55" />

        {/* Satu titik sinyal Tangerine hangat sebagai fokus */}
        <circle cx="920" cy="860" r="22" fill={T.tangerine} opacity="0.18" />
        <circle cx="920" cy="860" r="9.5" fill={T.tangerine} stroke="#FFFFFF" strokeWidth="3" />
      </g>

      {/* Penanda koordinat mikro kanan atas & bawah */}
      <text
        x="992"
        y="162"
        textAnchor="end"
        fill="#243894"
        fillOpacity="0.34"
        fontSize="16"
        fontWeight="700"
        fontFamily="monospace"
        letterSpacing="2"
      >
        OASE·SYS/02
      </text>
    </svg>
  );
};

/* ---------- 05. Radiant Shamsa Rosette (12-Fold Sculpted Islamic Relief) ---------- */
const BgSkyShamsaRosette: React.FC = () => {
  const cx = 860;
  const cy = 1090;
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const pt = (r: number, deg: number): [number, number] => [
    Number((cx + Math.cos(rad(deg)) * r).toFixed(2)),
    Number((cy + Math.sin(rad(deg)) * r).toFixed(2)),
  ];

  // 12-fold outer architectural kite petals (each split into sunlit & shaded 3D marble facets)
  const outerPetals = Array.from({ length: 12 }, (_, i) => {
    const a = i * 30;
    const tip = pt(430, a);
    const left = pt(268, a - 15);
    const right = pt(268, a + 15);
    const inner = pt(165, a);
    return {
      i,
      sunFace: `${inner[0]},${inner[1]} ${left[0]},${left[1]} ${tip[0]},${tip[1]}`,
      shadeFace: `${inner[0]},${inner[1]} ${tip[0]},${tip[1]} ${right[0]},${right[1]}`,
      ridge: `M ${inner[0]} ${inner[1]} L ${tip[0]} ${tip[1]}`,
    };
  });

  // 12-fold inner sculpted diamond rosette
  const innerPetals = Array.from({ length: 12 }, (_, i) => {
    const a = i * 30 + 15;
    const tip = pt(255, a);
    const left = pt(160, a - 15);
    const right = pt(160, a + 15);
    const base = pt(98, a);
    return {
      i,
      sunFace: `${base[0]},${base[1]} ${left[0]},${left[1]} ${tip[0]},${tip[1]}`,
      shadeFace: `${base[0]},${base[1]} ${tip[0]},${tip[1]} ${right[0]},${right[1]}`,
    };
  });

  // 3 interlocking rotated squares (12-fold dodecagram construction lines)
  const dodecaSquares = [0, 30, 60].map((rot) => {
    const pts = [0, 90, 180, 270].map((d) => pt(360, d + rot).join(",")).join(" ");
    return { rot, pts };
  });

  // 48 graduating micro-sunburst rays radiating softly beyond the rosette
  const rays = Array.from({ length: 48 }, (_, i) => {
    const a = i * 7.5;
    const isMajor = i % 4 === 0;
    const r1 = 446;
    const r2 = isMajor ? 536 : i % 2 === 0 ? 496 : 472;
    const [x1, y1] = pt(r1, a);
    const [x2, y2] = pt(r2, a);
    return { i, x1, y1, x2, y2, isMajor };
  });

  // 8-point central Khatam inner star
  const khatamPts = Array.from({ length: 16 }, (_, i) => {
    const r = i % 2 === 0 ? 52 : 24;
    return pt(r, i * 22.5 - 90).join(",");
  }).join(" ");

  return (
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <defs>
        <linearGradient id="ov2-05-sky" x1="12%" y1="0%" x2="88%" y2="100%">
          <stop offset="0%" stopColor="#F5FAFF" />
          <stop offset="50%" stopColor="#E6F2FC" />
          <stop offset="100%" stopColor="#CEE4F8" />
        </linearGradient>

        <radialGradient id="ov2-05-halo" cx="80%" cy="81%" r="54%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="48%" stopColor="#B8D7F4" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#E6F2FC" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="ov2-05-warm" cx="80%" cy="81%" r="24%">
          <stop offset="0%" stopColor="#F79420" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#F79420" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="ov2-05-shade" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C3DDF6" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#8DB8E6" stopOpacity="0.62" />
        </linearGradient>

        <linearGradient id="ov2-05-sun" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.94" />
          <stop offset="100%" stopColor="#E4F0FC" stopOpacity="0.78" />
        </linearGradient>
      </defs>

      <rect width="1080" height="1350" fill="url(#ov2-05-sky)" />
      <rect width="1080" height="1350" fill="url(#ov2-05-halo)" />
      <rect width="1080" height="1350" fill="url(#ov2-05-warm)" />

      {/* Cincin konstruksi kompas luar (hairline) */}
      <g fill="none" stroke="#243894">
        <circle cx={cx} cy={cy} r="552" strokeOpacity="0.08" strokeWidth="1.2" strokeDasharray="6 10" />
        <circle cx={cx} cy={cy} r="440" strokeOpacity="0.16" strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r="360" strokeOpacity="0.11" strokeWidth="1.2" />
      </g>

      {/* 48 sinar mikro Shamsa */}
      <g strokeLinecap="round">
        {rays.map((r) => (
          <line
            key={r.i}
            x1={r.x1}
            y1={r.y1}
            x2={r.x2}
            y2={r.y2}
            stroke={r.isMajor ? T.accent : "#3E67C8"}
            strokeOpacity={r.isMajor ? 0.34 : 0.16}
            strokeWidth={r.isMajor ? 2 : 1.2}
          />
        ))}
      </g>

      {/* 3 bujur sangkar 12-sisi (konstruksi sakral klasik) */}
      <g fill="none" stroke="#243894" strokeOpacity="0.18" strokeWidth="1.4">
        {dodecaSquares.map((sq) => (
          <polygon key={sq.rot} points={sq.pts} />
        ))}
      </g>

      {/* 12 kelopak relief 3D luar (setengah terang alabaster, setengah bayangan langit) */}
      <g>
        {outerPetals.map((p) => (
          <g key={p.i}>
            <polygon points={p.sunFace} fill="url(#ov2-05-sun)" stroke="#FFFFFF" strokeOpacity="0.88" strokeWidth="1.2" />
            <polygon points={p.shadeFace} fill="url(#ov2-05-shade)" stroke="#243894" strokeOpacity="0.18" strokeWidth="1.1" />
            <path d={p.ridge} stroke="#FFFFFF" strokeOpacity="0.92" strokeWidth="1.4" />
          </g>
        ))}
      </g>

      {/* 12 kelopak berlian dalam berukir */}
      <g>
        {innerPetals.map((p) => (
          <g key={p.i}>
            <polygon points={p.sunFace} fill="#FFFFFF" fillOpacity="0.9" stroke="#C5DEF5" strokeWidth="1.1" />
            <polygon points={p.shadeFace} fill="#B8D5F2" fillOpacity="0.72" stroke="#243894" strokeOpacity="0.22" strokeWidth="1.1" />
          </g>
        ))}
      </g>

      {/* Medali inti Shamsa + 1 cincin aksen emas-tangerine terkendali */}
      <circle cx={cx} cy={cy} r="96" fill="#FFFFFF" stroke="#B6D4EE" strokeWidth="2" />
      <circle cx={cx} cy={cy} r="76" fill="none" stroke={T.tangerine} strokeOpacity="0.86" strokeWidth="3.2" />
      <circle cx={cx} cy={cy} r="62" fill="#EEF6FD" stroke="#243894" strokeOpacity="0.22" strokeWidth="1.2" />
      <polygon points={khatamPts} fill="#243894" fillOpacity="0.14" stroke="#243894" strokeOpacity="0.45" strokeWidth="1.6" />
      <circle cx={cx} cy={cy} r="9" fill={T.tangerine} />
    </svg>
  );
};

/* ---------- 06. Stepped Muqarnas Vault (3D Isometric Faceted Plaster) ---------- */
const BgSkyMuqarnasFacets: React.FC = () => {
  // Proyeksi isometrik sejati (sudut 30°) untuk sel Muqarnas 3D bertingkat
  const S = 84;
  const dx = S * Math.cos(Math.PI / 6); // ~72.75
  const dy = S * 0.5; // 42
  const originX = 1040;
  const originY = 1280;

  // Koordinat grid bertingkat (u ke kiri-bawah, v ke kiri-atas, h tinggi kolom) — menyusun sudut kubah kanan-bawah
  const blocks: { u: number; v: number; h: number; accent?: boolean; arch?: boolean }[] = [
    // Lapis belakang tinggi di tepi kanan
    { u: 0, v: 0, h: 6.4 },
    { u: 0, v: 1, h: 5.5, arch: true },
    { u: 0, v: 2, h: 4.5 },
    { u: 0, v: 3, h: 3.4 },
    // Lapis tengah bertingkat
    { u: 1, v: 0, h: 5.1, arch: true, accent: true },
    { u: 1, v: 1, h: 4.1, arch: true },
    { u: 1, v: 2, h: 3.1 },
    { u: 1, v: 3, h: 2.0 },
    // Lapis depan makin rendah mengarah ke kiri-bawah (ruang judul kiri-atas tetap 100% lapang)
    { u: 2, v: 0, h: 3.7 },
    { u: 2, v: 1, h: 2.7, arch: true },
    { u: 2, v: 2, h: 1.8 },
    { u: 3, v: 0, h: 2.3 },
    { u: 3, v: 1, h: 1.4 },
    { u: 4, v: 0, h: 1.1 },
  ];

  // Urutkan pelukisan dari belakang ke depan (v besar + u kecil dulu) agar oklusi 3D akurat
  const sorted = [...blocks].sort((a, b) => a.u - b.u || b.v - a.v);

  return (
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <defs>
        <linearGradient id="ov2-06-sky" x1="12%" y1="0%" x2="88%" y2="100%">
          <stop offset="0%" stopColor="#F5FAFF" />
          <stop offset="52%" stopColor="#E6F2FC" />
          <stop offset="100%" stopColor="#CDE4F8" />
        </linearGradient>

        <linearGradient id="ov2-06-top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#ECF5FD" />
        </linearGradient>

        <linearGradient id="ov2-06-left" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E2EFFC" />
          <stop offset="100%" stopColor="#C1DCF6" />
        </linearGradient>

        <linearGradient id="ov2-06-right" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B8D5F3" />
          <stop offset="100%" stopColor="#8DB7E4" />
        </linearGradient>

        <radialGradient id="ov2-06-gridfade" cx="82%" cy="80%" r="64%">
          <stop offset="0%" stopColor="white" stopOpacity="0.9" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="ov2-06-gridmask">
          <rect width="1080" height="1350" fill="url(#ov2-06-gridfade)" />
        </mask>
      </defs>

      <rect width="1080" height="1350" fill="url(#ov2-06-sky)" />

      {/* Garis konstruksi isometrik halus (terbuka di kanan bawah saja) */}
      <g mask="url(#ov2-06-gridmask)" stroke="#243894" strokeOpacity="0.10" strokeWidth="1.2">
        {Array.from({ length: 12 }, (_, i) => {
          const offset = i * 96 - 180;
          return (
            <React.Fragment key={i}>
              <line x1={offset} y1={1350} x2={offset + 900} y2={1350 - 900 * Math.tan(Math.PI / 6)} />
              <line x1={1080 - offset} y1={1350} x2={1080 - offset - 900} y2={1350 - 900 * Math.tan(Math.PI / 6)} />
            </React.Fragment>
          );
        })}
      </g>

      {/* Blok Muqarnas 3D bertingkat */}
      <g>
        {sorted.map((b) => {
          // Pusat alas prisma isometrik
          const bx = originX - b.u * dx - b.v * dx;
          const by = originY + b.u * dy - b.v * dy;
          const heightPx = b.h * 92;
          const ty = by - heightPx;

          // 4 sudut bidang atas (diamond isometrik)
          const topN = `${bx},${ty - dy}`;
          const topE = `${bx + dx},${ty}`;
          const topS = `${bx},${ty + dy}`;
          const topW = `${bx - dx},${ty}`;

          // 3 sudut bidang bawah tampak
          const botE = `${bx + dx},${by}`;
          const botS = `${bx},${by + dy}`;
          const botW = `${bx - dx},${by}`;

          // Relung lengkung mihrab halus di sisi kiri blok utama
          const archTopY = ty + 34;
          const archBotY = Math.min(by - 14, ty + 148);
          const archX1 = bx - dx + 16;
          const archX2 = bx - 16;
          const archMidX = (archX1 + archX2) / 2;

          return (
            <g key={`${b.u}-${b.v}`}>
              {/* Bidang kiri (cahaya langit) */}
              <polygon
                points={`${topW} ${topS} ${botS} ${botW}`}
                fill="url(#ov2-06-left)"
                stroke="#FFFFFF"
                strokeOpacity="0.65"
                strokeWidth="1.3"
              />
              {/* Bidang kanan (bayangan cerulean lembut) */}
              <polygon
                points={`${topS} ${topE} ${botE} ${botS}`}
                fill="url(#ov2-06-right)"
                stroke="#243894"
                strokeOpacity="0.16"
                strokeWidth="1.2"
              />
              {/* Bidang atas (alabaster putih terkena cahaya langit) */}
              <polygon
                points={`${topN} ${topE} ${topS} ${topW}`}
                fill="url(#ov2-06-top)"
                stroke="#FFFFFF"
                strokeWidth="1.6"
              />
              {/* Garis lipatan arsitektural halus */}
              <line x1={bx} y1={ty + dy} x2={bx} y2={by + dy} stroke="#243894" strokeOpacity="0.14" strokeWidth="1.2" />

              {/* Relung lengkung Muqarnas ukiran halus */}
              {b.arch && heightPx > 180 ? (
                <path
                  d={`M ${archX1} ${archBotY} L ${archX1} ${archTopY + 34} Q ${archMidX} ${archTopY - 8} ${archX2} ${archTopY + 34 + dy * 0.45} L ${archX2} ${archBotY + dy * 0.45}`}
                  fill="#243894"
                  fillOpacity="0.06"
                  stroke="#243894"
                  strokeOpacity="0.22"
                  strokeWidth="1.4"
                />
              ) : null}

              {/* Satu garis sinar matahari pagi tangerine yang jatuh di tepi prisma fokus */}
              {b.accent ? (
                <>
                  <polyline
                    points={`${topW} ${topS} ${topE}`}
                    fill="none"
                    stroke={T.tangerine}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx={bx} cy={ty + dy} r="6.5" fill={T.tangerine} stroke="#FFFFFF" strokeWidth="2.5" />
                </>
              ) : null}
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/* ---------- 03, 04, 07, 08, 09, 10. Bespoke Light-Mode Architectural & White Mosque Plates ---------- */
const BgLightPhotoPlate: React.FC<{
  asset: string;
  veil: string;
  objectPosition?: string;
  imgOpacity?: number;
}> = ({ asset, veil, objectPosition = "center bottom", imgOpacity = 1 }) => (
  <>
    <AbsoluteFill style={{ background: T.bg }} />
    <Img
      src={staticFile(asset)}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition,
        opacity: imgOpacity,
      }}
    />
    {/* Veil mikro hanya menjaga kontras tepi footer/headline tanpa memudarkan detail arsitektur */}
    <AbsoluteFill style={{ background: veil }} />
  </>
);

export const OaseV2Background: React.FC<{ id?: OaseV2BgId; index?: number }> = ({
  id = "sky-oase-horizon",
}) => {
  switch (id) {
    case "sky-oase-horizon":
      return <BgSkyOaseHorizon />;
    case "sky-swiss-circuit":
      return <BgSkySwissCircuit />;
    case "photo-sunlit-mihrab":
      return (
        <BgLightPhotoPlate
          asset="brands/oasev2/backgrounds/03-sunlit-mihrab.jpg"
          objectPosition="center bottom"
          veil="linear-gradient(180deg, rgba(236,245,253,0.16) 0%, rgba(236,245,253,0.0) 28%, rgba(236,245,253,0.0) 80%, rgba(230,242,252,0.52) 100%)"
        />
      );
    case "photo-sky-glass":
      return (
        <BgLightPhotoPlate
          asset="brands/oasev2/backgrounds/04-sky-glass.jpg"
          objectPosition="center bottom"
          veil="linear-gradient(180deg, rgba(236,245,253,0.14) 0%, rgba(236,245,253,0.0) 28%, rgba(236,245,253,0.0) 78%, rgba(230,242,252,0.58) 100%)"
        />
      );
    case "sky-shamsa-rosette":
      return <BgSkyShamsaRosette />;
    case "sky-muqarnas-facets":
      return <BgSkyMuqarnasFacets />;
    case "photo-sunlit-mashrabiya":
      return (
        <BgLightPhotoPlate
          asset="brands/oasev2/backgrounds/07-sunlit-mashrabiya.jpg"
          objectPosition="center bottom"
          veil="linear-gradient(180deg, rgba(236,245,253,0.16) 0%, rgba(236,245,253,0.0) 28%, rgba(236,245,253,0.0) 80%, rgba(230,242,252,0.54) 100%)"
        />
      );
    case "photo-minimal-study":
      return (
        <BgLightPhotoPlate
          asset="brands/oasev2/backgrounds/08-minimal-study.jpg"
          objectPosition="center bottom"
          veil="linear-gradient(180deg, rgba(236,245,253,0.16) 0%, rgba(236,245,253,0.0) 28%, rgba(236,245,253,0.0) 80%, rgba(230,242,252,0.54) 100%)"
        />
      );
    case "photo-white-dome":
      return (
        <BgLightPhotoPlate
          asset="brands/oasev2/backgrounds/09-white-dome.jpg"
          objectPosition="center bottom"
          veil="linear-gradient(180deg, rgba(236,245,253,0.14) 0%, rgba(236,245,253,0.0) 28%, rgba(236,245,253,0.0) 80%, rgba(230,242,252,0.52) 100%)"
        />
      );
    case "photo-white-colonnade":
      return (
        <BgLightPhotoPlate
          asset="brands/oasev2/backgrounds/10-white-colonnade.jpg"
          objectPosition="center bottom"
          veil="linear-gradient(180deg, rgba(236,245,253,0.14) 0%, rgba(236,245,253,0.0) 28%, rgba(236,245,253,0.0) 80%, rgba(230,242,252,0.52) 100%)"
        />
      );
    case "photo-white-mosque-courtyard":
      return (
        <BgLightPhotoPlate
          asset="brands/oasev2/backgrounds/11-white-mosque-courtyard.jpg"
          objectPosition="center bottom"
          veil="linear-gradient(180deg, rgba(236,245,253,0.14) 0%, rgba(236,245,253,0.0) 28%, rgba(236,245,253,0.0) 80%, rgba(230,242,252,0.52) 100%)"
        />
      );
    case "photo-minimal-sajadah":
      return (
        <BgLightPhotoPlate
          asset="brands/oasev2/backgrounds/12-minimal-sajadah.jpg"
          objectPosition="center bottom"
          veil="linear-gradient(180deg, rgba(236,245,253,0.14) 0%, rgba(236,245,253,0.0) 28%, rgba(236,245,253,0.0) 80%, rgba(230,242,252,0.52) 100%)"
        />
      );
    case "photo-sunlit-quran":
      return (
        <BgLightPhotoPlate
          asset="brands/oasev2/backgrounds/13-sunlit-quran.jpg"
          objectPosition="center bottom"
          veil="linear-gradient(180deg, rgba(236,245,253,0.14) 0%, rgba(236,245,253,0.0) 28%, rgba(236,245,253,0.0) 80%, rgba(230,242,252,0.52) 100%)"
        />
      );
    case "photo-dua-mosque":
      return (
        <BgLightPhotoPlate
          asset="brands/oasev2/backgrounds/14-dua-mosque.jpg"
          objectPosition="center bottom"
          veil="linear-gradient(180deg, rgba(236,245,253,0.14) 0%, rgba(236,245,253,0.0) 28%, rgba(236,245,253,0.0) 80%, rgba(230,242,252,0.52) 100%)"
        />
      );
  }
};
