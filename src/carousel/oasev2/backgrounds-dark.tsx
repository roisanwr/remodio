import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { OASEV2_OASE_PILL as T } from "../../design-system/brand-oasev2";

export type OaseV2DarkBgFamily =
  | "Brand & Atmospheric"
  | "Architectural Tech"
  | "Sacred Islamic Geometry"
  | "Abstract Geometric"
  | "Photo: Twilight White Mosque"
  | "Photo: 3D Dark Cobalt Studio"
  | "Photo: Islamic Night Serenity";

export type OaseV2DarkBgMeta = {
  id: OaseV2DarkBgId;
  code: string;
  name: string;
  family: OaseV2DarkBgFamily;
  bestFor: string;
  sampleHeadline: string;
  sampleBody: string;
};

export const OASEV2_DARK_BACKGROUNDS = [
  {
    id: "dark-oase-horizon",
    code: "01",
    name: "Dark Oase Horizon",
    family: "Brand & Atmospheric",
    bestFor: "Cover utama mode gelap, hook kuat, & pengumuman pondok",
    sampleHeadline: "Jago IT,\ntetap **jago ngaji.**",
    sampleBody: "Dua kekuatan yang berjalan beriringan di satu lingkungan pondok.",
  },
  {
    id: "dark-shamsa-relief",
    code: "02",
    name: "Midnight Shamsa Relief",
    family: "Sacred Islamic Geometry",
    bestFor: "Slide dalil, kutipan ulama, & adab penuntut ilmu versi malam",
    sampleHeadline: "Cahaya ilmu,\n**menerangi arah.**",
    sampleBody: "Relief geometri Shamsa 12-sisi dalam balutan biru malam & cahaya emas.",
  },
  {
    id: "photo-twilight-white-dome",
    code: "03",
    name: "Twilight White Dome",
    family: "Photo: Twilight White Mosque",
    bestFor: "Pilar Agama, kajian malam, & penutup CTA yang megah",
    sampleHeadline: "Ilmu kuat,\n**adab terjaga.**",
    sampleBody: "Rutinitas tahfidz dan pembinaan adab menjadi pondasi setiap hari.",
  },
  {
    id: "photo-dark-cobalt-glass",
    code: "04",
    name: "Dark Cobalt Fluted Glass",
    family: "Photo: 3D Dark Cobalt Studio",
    bestFor: "Pilar Teknologi, showcase karya santri, & marketing PSB",
    sampleHeadline: "Bukan sekadar\n**pengguna.**",
    sampleBody: "Santri dibina menjadi pencipta karya teknologi yang bermanfaat.",
  },
  {
    id: "dark-swiss-circuit",
    code: "05",
    name: "Dark Swiss Circuit",
    family: "Architectural Tech",
    bestFor: "Slide statistik, data, kurikulum IT, & alur terstruktur mode gelap",
    sampleHeadline: "Sistem rapi,\n**kerja tenang.**",
    sampleBody: "Grid arsitektural gelap dengan jalur sirkuit presisi untuk data dan teknologi.",
  },
  {
    id: "dark-muqarnas-vault",
    code: "06",
    name: "Midnight Muqarnas Vault",
    family: "Sacred Islamic Geometry",
    bestFor: "Slide checklist, langkah bertahap, & arsitektur ilmu bertingkat",
    sampleHeadline: "Pondasi kokoh,\n**langkah terukur.**",
    sampleBody: "Geometri Muqarnas 3D bertingkat versi malam dengan aksen cahaya emas.",
  },
  {
    id: "photo-twilight-white-colonnade",
    code: "07",
    name: "Twilight White Colonnade",
    family: "Photo: Twilight White Mosque",
    bestFor: "Slide perjalanan santri, adab, & penutup CTA versi malam",
    sampleHeadline: "Satu langkah,\n**menuju manfaat.**",
    sampleBody: "Deretan lengkung masjid putih di waktu senja untuk alur cerita dan penutup.",
  },
  {
    id: "photo-night-mushaf",
    code: "08",
    name: "Night Mushaf & Warm Light",
    family: "Photo: Islamic Night Serenity",
    bestFor: "Slide dalil Al-Qur'an, tahfidz, & muroja'ah malam",
    sampleHeadline: "Awali malam\n**dengan Qur'an.**",
    sampleBody: "Cahaya hangat di sudut muroja'ah untuk slide dalil dan renungan hati.",
  },
  {
    id: "dark-bauhaus-eclipse",
    code: "09",
    name: "Bauhaus Quarter Eclipse",
    family: "Abstract Geometric",
    bestFor: "Cover editorial modern, mitos vs fakta, & pengumuman tegas",
    sampleHeadline: "Fokus karya,\n**bukan ramai.**",
    sampleBody: "Komposisi lengkung Bauhaus asimetris dengan aksen gerhana cahaya emas.",
  },
  {
    id: "dark-parametric-ribbon",
    code: "10",
    name: "Parametric Silk Mesh",
    family: "Abstract Geometric",
    bestFor: "Pilar Teknologi, AI, alur data, & narasi pertumbuhan halus",
    sampleHeadline: "Terhubung rapi,\n**terus mengalir.**",
    sampleBody: "Anyaman kurva parametrik 28 helai dengan gradasi cahaya biru & amber.",
  },
  {
    id: "dark-prism-shards",
    code: "11",
    name: "Optical Prism Shards",
    family: "Abstract Geometric",
    bestFor: "Showcase produk santri, fitur digital, & cover promo kontras tinggi",
    sampleHeadline: "Jernih melihat\n**arah masa depan.**",
    sampleBody: "Lapisan prisma kaca transparan diagonal dengan bias sinar oranye presisi.",
  },
  {
    id: "dark-louvre-slats",
    code: "12",
    name: "Kinetic Louvre Folds",
    family: "Abstract Geometric",
    bestFor: "Slide kredibilitas pondok, kurikulum terstruktur, & penutup elegan",
    sampleHeadline: "Disiplin hari ini,\n**hasil nanti.**",
    sampleBody: "Lipatan arsitektural berirama dengan satu celah cahaya hangat yang tegas.",
  },
] as const;

export type OaseV2DarkBgId = (typeof OASEV2_DARK_BACKGROUNDS)[number]["id"];

const SVG_BASE: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  pointerEvents: "none",
};

/* ---------- 01. Dark Oase Horizon (Velvety Royal Indigo + Tangerine Arc) ---------- */
const BgDarkOaseHorizon: React.FC = () => (
  <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
    <defs>
      {/* Dasar biru royal malam bertingkat — dalam di kiri-atas, bercahaya lembut di kanan-bawah */}
      <linearGradient id="ov2d-01-sky" x1="10%" y1="0%" x2="90%" y2="100%">
        <stop offset="0%" stopColor="#0E1748" />
        <stop offset="50%" stopColor="#17256A" />
        <stop offset="100%" stopColor="#24388F" />
      </linearGradient>

      {/* Halo cahaya hangat tangerine di kanan bawah */}
      <radialGradient id="ov2d-01-warm" cx="86%" cy="76%" r="54%">
        <stop offset="0%" stopColor="#F79420" stopOpacity="0.26" />
        <stop offset="45%" stopColor="#3B56C4" stopOpacity="0.24" />
        <stop offset="100%" stopColor="#162362" stopOpacity="0" />
      </radialGradient>

      {/* Pita kaca safir lapis belakang */}
      <linearGradient id="ov2d-01-rib1" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#0E184A" stopOpacity="0.4" />
        <stop offset="55%" stopColor="#2D45A8" stopOpacity="0.58" />
        <stop offset="100%" stopColor="#5C7BF0" stopOpacity="0.26" />
      </linearGradient>

      {/* Pita kaca safir lapis depan */}
      <linearGradient id="ov2d-01-rib2" x1="15%" y1="100%" x2="95%" y2="10%">
        <stop offset="0%" stopColor="#121E5A" stopOpacity="0.72" />
        <stop offset="52%" stopColor="#283F9E" stopOpacity="0.54" />
        <stop offset="100%" stopColor="#7C9BFF" stopOpacity="0.22" />
      </linearGradient>

      {/* Garis pantulan safir terang */}
      <linearGradient id="ov2d-01-edge" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#8AA7FF" stopOpacity="0" />
        <stop offset="52%" stopColor="#8AA7FF" stopOpacity="0.52" />
        <stop offset="88%" stopColor="#FFFFFF" stopOpacity="0.75" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
      </linearGradient>

      {/* Busur fokus cahaya tangerine menyala */}
      <linearGradient id="ov2d-01-amber" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#F79420" stopOpacity="0" />
        <stop offset="56%" stopColor="#FFA630" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#FFD28A" stopOpacity="0" />
      </linearGradient>

      {/* Grid titik halus tersembunyi di tepi kanan-bawah */}
      <radialGradient id="ov2d-01-dotfade" cx="85%" cy="80%" r="62%">
        <stop offset="0%" stopColor="white" stopOpacity="1" />
        <stop offset="100%" stopColor="white" stopOpacity="0" />
      </radialGradient>
      <mask id="ov2d-01-dotmask">
        <rect width="1080" height="1350" fill="url(#ov2d-01-dotfade)" />
      </mask>
      <pattern id="ov2d-01-dots" width="32" height="32" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="3" r="1.5" fill="#9EB7FF" fillOpacity="0.22" />
      </pattern>
    </defs>

    <rect width="1080" height="1350" fill="url(#ov2d-01-sky)" />
    <rect width="1080" height="1350" fill="url(#ov2d-01-warm)" />
    <rect width="1080" height="1350" fill="url(#ov2d-01-dots)" mask="url(#ov2d-01-dotmask)" />

    {/* Cincin horizon konsentris di kanan bawah */}
    <g fill="none" stroke="#9BB5FF">
      <circle cx="980" cy="1120" r="320" strokeOpacity="0.18" strokeWidth="1.8" />
      <circle cx="980" cy="1120" r="490" strokeOpacity="0.14" strokeWidth="1.5" strokeDasharray="10 14" />
      <circle cx="980" cy="1120" r="670" strokeOpacity="0.10" strokeWidth="1.4" />
      <circle cx="980" cy="1120" r="860" strokeOpacity="0.06" strokeWidth="1.2" />
    </g>

    {/* Lapisan pita kaca belakang */}
    <path
      d="M 160 1370 C 330 1120, 560 980, 770 845 C 940 735, 1030 610, 1110 470 L 1110 1370 Z"
      fill="url(#ov2d-01-rib1)"
    />

    {/* Lapisan pita kaca depan */}
    <path
      d="M 330 1370 C 495 1170, 690 1055, 870 920 C 985 832, 1055 745, 1110 640 L 1110 1370 Z"
      fill="url(#ov2d-01-rib2)"
    />

    {/* Garis tepi pantulan cahaya */}
    <path
      d="M 160 1370 C 330 1120, 560 980, 770 845 C 940 735, 1030 610, 1110 470"
      fill="none"
      stroke="url(#ov2d-01-edge)"
      strokeWidth="3.2"
    />
    <path
      d="M 330 1370 C 495 1170, 690 1055, 870 920 C 985 832, 1055 745, 1110 640"
      fill="none"
      stroke="#8FA9FF"
      strokeOpacity="0.46"
      strokeWidth="2.4"
    />

    {/* 1 Busur fokus tangerine hangat menyala */}
    <path
      d="M 520 1235 C 660 1110, 815 1015, 965 895"
      fill="none"
      stroke="url(#ov2d-01-amber)"
      strokeWidth="5.5"
      strokeLinecap="round"
    />

    {/* Titik percikan cahaya */}
    <circle cx="965" cy="895" r="24" fill={T.accent} opacity="0.22" />
    <circle cx="965" cy="895" r="7.5" fill="#FFD18A" />
  </svg>
);

/* ---------- 02. Midnight Shamsa Relief (12-Fold Sculpted Sapphire & Gold) ---------- */
const BgDarkShamsaRelief: React.FC = () => {
  const cx = 860;
  const cy = 1090;
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const pt = (r: number, deg: number): [number, number] => [
    Number((cx + Math.cos(rad(deg)) * r).toFixed(2)),
    Number((cy + Math.sin(rad(deg)) * r).toFixed(2)),
  ];

  const outerPetals = Array.from({ length: 12 }, (_, i) => {
    const a = i * 30;
    const tip = pt(430, a);
    const left = pt(268, a - 15);
    const right = pt(268, a + 15);
    const inner = pt(165, a);
    return {
      i,
      litFace: `${inner[0]},${inner[1]} ${left[0]},${left[1]} ${tip[0]},${tip[1]}`,
      shadeFace: `${inner[0]},${inner[1]} ${tip[0]},${tip[1]} ${right[0]},${right[1]}`,
      ridge: `M ${inner[0]} ${inner[1]} L ${tip[0]} ${tip[1]}`,
    };
  });

  const innerPetals = Array.from({ length: 12 }, (_, i) => {
    const a = i * 30 + 15;
    const tip = pt(255, a);
    const left = pt(160, a - 15);
    const right = pt(160, a + 15);
    const base = pt(98, a);
    return {
      i,
      litFace: `${base[0]},${base[1]} ${left[0]},${left[1]} ${tip[0]},${tip[1]}`,
      shadeFace: `${base[0]},${base[1]} ${tip[0]},${tip[1]} ${right[0]},${right[1]}`,
    };
  });

  const dodecaSquares = [0, 30, 60].map((rot) => {
    const pts = [0, 90, 180, 270].map((d) => pt(360, d + rot).join(",")).join(" ");
    return { rot, pts };
  });

  const rays = Array.from({ length: 48 }, (_, i) => {
    const a = i * 7.5;
    const isMajor = i % 4 === 0;
    const r1 = 446;
    const r2 = isMajor ? 536 : i % 2 === 0 ? 496 : 472;
    const [x1, y1] = pt(r1, a);
    const [x2, y2] = pt(r2, a);
    return { i, x1, y1, x2, y2, isMajor };
  });

  const khatamPts = Array.from({ length: 16 }, (_, i) => {
    const r = i % 2 === 0 ? 52 : 24;
    return pt(r, i * 22.5 - 90).join(",");
  }).join(" ");

  return (
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <defs>
        <linearGradient id="ov2d-02-sky" x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor="#0E1747" />
          <stop offset="52%" stopColor="#162362" />
          <stop offset="100%" stopColor="#233585" />
        </linearGradient>

        <radialGradient id="ov2d-02-halo" cx="80%" cy="81%" r="54%">
          <stop offset="0%" stopColor="#3B57C9" stopOpacity="0.46" />
          <stop offset="50%" stopColor="#233585" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#162362" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="ov2d-02-goldglow" cx="80%" cy="81%" r="24%">
          <stop offset="0%" stopColor="#FFA630" stopOpacity="0.30" />
          <stop offset="100%" stopColor="#FFA630" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="ov2d-02-lit" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3852BF" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#243894" stopOpacity="0.68" />
        </linearGradient>

        <linearGradient id="ov2d-02-shade" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#172464" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#0C1440" stopOpacity="0.86" />
        </linearGradient>
      </defs>

      <rect width="1080" height="1350" fill="url(#ov2d-02-sky)" />
      <rect width="1080" height="1350" fill="url(#ov2d-02-halo)" />
      <rect width="1080" height="1350" fill="url(#ov2d-02-goldglow)" />

      {/* Cincin kompas luar */}
      <g fill="none" stroke="#9DB6FF">
        <circle cx={cx} cy={cy} r="552" strokeOpacity="0.12" strokeWidth="1.2" strokeDasharray="6 10" />
        <circle cx={cx} cy={cy} r="440" strokeOpacity="0.22" strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r="360" strokeOpacity="0.15" strokeWidth="1.2" />
      </g>

      {/* 48 sinar kompas Shamsa */}
      <g strokeLinecap="round">
        {rays.map((r) => (
          <line
            key={r.i}
            x1={r.x1}
            y1={r.y1}
            x2={r.x2}
            y2={r.y2}
            stroke={r.isMajor ? T.accent : "#8BA7FF"}
            strokeOpacity={r.isMajor ? 0.48 : 0.20}
            strokeWidth={r.isMajor ? 2 : 1.2}
          />
        ))}
      </g>

      {/* Konstruksi 3 bujur sangkar 12-sisi */}
      <g fill="none" stroke="#8CA8FF" strokeOpacity="0.24" strokeWidth="1.4">
        {dodecaSquares.map((sq) => (
          <polygon key={sq.rot} points={sq.pts} />
        ))}
      </g>

      {/* 12 kelopak relief 3D safir */}
      <g>
        {outerPetals.map((p) => (
          <g key={p.i}>
            <polygon points={p.litFace} fill="url(#ov2d-02-lit)" stroke="#9BB6FF" strokeOpacity="0.38" strokeWidth="1.2" />
            <polygon points={p.shadeFace} fill="url(#ov2d-02-shade)" stroke="#4C67CE" strokeOpacity="0.26" strokeWidth="1.1" />
            <path d={p.ridge} stroke="#BFD1FF" strokeOpacity="0.46" strokeWidth="1.3" />
          </g>
        ))}
      </g>

      {/* 12 berlian dalam */}
      <g>
        {innerPetals.map((p) => (
          <g key={p.i}>
            <polygon points={p.litFace} fill="#3A55C4" fillOpacity="0.72" stroke="#AFC5FF" strokeOpacity="0.36" strokeWidth="1.1" />
            <polygon points={p.shadeFace} fill="#14205B" fillOpacity="0.88" stroke="#536ED4" strokeOpacity="0.24" strokeWidth="1.1" />
          </g>
        ))}
      </g>

      {/* Inti Shamsa bercincin emas-tangerine bercahaya */}
      <circle cx={cx} cy={cy} r="96" fill="#131F5A" stroke="#7E9BFF" strokeOpacity="0.42" strokeWidth="2" />
      <circle cx={cx} cy={cy} r="76" fill="none" stroke={T.accent} strokeOpacity="0.92" strokeWidth="3.4" />
      <circle cx={cx} cy={cy} r="62" fill="#1C2C78" stroke="#8FA9FF" strokeOpacity="0.28" strokeWidth="1.2" />
      <polygon points={khatamPts} fill="#FFA630" fillOpacity="0.20" stroke="#FFA630" strokeOpacity="0.72" strokeWidth="1.6" />
      <circle cx={cx} cy={cy} r="9" fill="#FFD18A" />
    </svg>
  );
};

/* ---------- 05. Dark Swiss Circuit (Precision Nocturnal Tech Editorial) ---------- */
const BgDarkSwissCircuit: React.FC = () => {
  const cols = [88, 314, 540, 766, 992];
  const rows = [180, 420, 660, 900, 1140];

  return (
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <defs>
        <linearGradient id="ov2d-05-base" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0E1747" />
          <stop offset="55%" stopColor="#162362" />
          <stop offset="100%" stopColor="#223585" />
        </linearGradient>

        <linearGradient id="ov2d-05-glass1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B56C4" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#1A2A75" stopOpacity="0.58" />
        </linearGradient>

        <linearGradient id="ov2d-05-glass2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2940A0" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#111C52" stopOpacity="0.62" />
        </linearGradient>

        <linearGradient id="ov2d-05-trace" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8AA7FF" stopOpacity="0.12" />
          <stop offset="55%" stopColor="#8AA7FF" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#D2E0FF" stopOpacity="0.88" />
        </linearGradient>

        <linearGradient id="ov2d-05-gridmask-g" x1="15%" y1="15%" x2="90%" y2="90%">
          <stop offset="0%" stopColor="white" stopOpacity="0.22" />
          <stop offset="55%" stopColor="white" stopOpacity="0.55" />
          <stop offset="100%" stopColor="white" stopOpacity="1" />
        </linearGradient>
        <mask id="ov2d-05-gridmask">
          <rect width="1080" height="1350" fill="url(#ov2d-05-gridmask-g)" />
        </mask>
      </defs>

      <rect width="1080" height="1350" fill="url(#ov2d-05-base)" />

      {/* Swiss Editorial 4-column hairline grid */}
      <g mask="url(#ov2d-05-gridmask)">
        {cols.map((x) => (
          <line key={x} x1={x} y1={76} x2={x} y2={1278} stroke="#9AB5FF" strokeOpacity="0.13" strokeWidth="1.3" />
        ))}
        {rows.map((y) => (
          <line key={y} x1={88} y1={y} x2={992} y2={y} stroke="#9AB5FF" strokeOpacity="0.11" strokeWidth="1.2" />
        ))}
        {[540, 766, 992].map((x) =>
          [660, 900, 1140].map((y) => (
            <g key={`${x}-${y}`} stroke="#B5C9FF" strokeOpacity="0.34" strokeWidth="1.6">
              <line x1={x - 7} y1={y} x2={x + 7} y2={y} />
              <line x1={x} y1={y - 7} x2={x} y2={y + 7} />
            </g>
          )),
        )}
      </g>

      {/* Panel kaca safir bertumpuk di kuadran kanan-bawah */}
      <g>
        <rect
          x="600"
          y="760"
          width="392"
          height="320"
          rx="32"
          fill="url(#ov2d-05-glass2)"
          stroke="#7E9BFF"
          strokeOpacity="0.28"
          strokeWidth="2"
        />
        <rect
          x="690"
          y="670"
          width="350"
          height="300"
          rx="32"
          fill="url(#ov2d-05-glass1)"
          stroke="#A6BEFF"
          strokeOpacity="0.36"
          strokeWidth="2"
        />
        <line x1="730" y1="736" x2="960" y2="736" stroke="#B6CBFF" strokeOpacity="0.24" strokeWidth="2" />
        <rect x="730" y="766" width="142" height="16" rx="8" fill="#B6CBFF" fillOpacity="0.24" />
        <rect x="730" y="798" width="214" height="14" rx="7" fill="#9BB5FF" fillOpacity="0.16" />
        <rect x="730" y="828" width="110" height="14" rx="7" fill="#9BB5FF" fillOpacity="0.13" />
      </g>

      {/* Jalur sirkuit presisi 45° */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <polyline
          points="314,1350 314,1140 434,1020 766,1020 846,940 846,798"
          stroke="url(#ov2d-05-trace)"
          strokeWidth="3.5"
        />
        <polyline
          points="420,1350 420,1176 508,1088 824,1088 920,992 920,860 992,788 992,560"
          stroke="#9BB5FF"
          strokeOpacity="0.36"
          strokeWidth="2.4"
        />
        <polyline
          points="992,180 992,330 932,390 932,540"
          stroke="#9BB5FF"
          strokeOpacity="0.28"
          strokeWidth="2"
        />
      </g>

      {/* Node terminal + 1 fokus menyala tangerine */}
      <g>
        <circle cx="846" cy="798" r="10" fill="#162362" stroke="#D2E0FF" strokeWidth="4" />
        <circle cx="932" cy="540" r="7" fill="#162362" stroke="#9BB5FF" strokeWidth="3" />
        <circle cx="434" cy="1020" r="6" fill="#B6CBFF" opacity="0.65" />

        <circle cx="920" cy="860" r="26" fill={T.accent} opacity="0.24" />
        <circle cx="920" cy="860" r="9.5" fill={T.accent} stroke="#FFFFFF" strokeWidth="3" />
      </g>

      <text
        x="992"
        y="162"
        textAnchor="end"
        fill="#A8C0FF"
        fillOpacity="0.42"
        fontSize="16"
        fontWeight="700"
        fontFamily="monospace"
        letterSpacing="2"
      >
        OASE·SYS/05
      </text>
    </svg>
  );
};

/* ---------- 06. Midnight Muqarnas Vault (3D Isometric Sapphire & Gold) ---------- */
const BgDarkMuqarnasVault: React.FC = () => {
  const S = 84;
  const dx = S * Math.cos(Math.PI / 6);
  const dy = S * 0.5;
  const originX = 1040;
  const originY = 1280;

  const blocks: { u: number; v: number; h: number; accent?: boolean; arch?: boolean }[] = [
    { u: 0, v: 0, h: 6.4 },
    { u: 0, v: 1, h: 5.5, arch: true },
    { u: 0, v: 2, h: 4.5 },
    { u: 0, v: 3, h: 3.4 },
    { u: 1, v: 0, h: 5.1, arch: true, accent: true },
    { u: 1, v: 1, h: 4.1, arch: true },
    { u: 1, v: 2, h: 3.1 },
    { u: 1, v: 3, h: 2.0 },
    { u: 2, v: 0, h: 3.7 },
    { u: 2, v: 1, h: 2.7, arch: true },
    { u: 2, v: 2, h: 1.8 },
    { u: 3, v: 0, h: 2.3 },
    { u: 3, v: 1, h: 1.4 },
    { u: 4, v: 0, h: 1.1 },
  ];

  const sorted = [...blocks].sort((a, b) => a.u - b.u || b.v - a.v);

  return (
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <defs>
        <linearGradient id="ov2d-06-sky" x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor="#0E1747" />
          <stop offset="52%" stopColor="#162362" />
          <stop offset="100%" stopColor="#233585" />
        </linearGradient>

        <linearGradient id="ov2d-06-top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3D59CA" />
          <stop offset="100%" stopColor="#2940A3" />
        </linearGradient>

        <linearGradient id="ov2d-06-left" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#25398F" />
          <stop offset="100%" stopColor="#18266B" />
        </linearGradient>

        <linearGradient id="ov2d-06-right" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#14205B" />
          <stop offset="100%" stopColor="#0B123A" />
        </linearGradient>

        <radialGradient id="ov2d-06-gridfade" cx="82%" cy="80%" r="64%">
          <stop offset="0%" stopColor="white" stopOpacity="0.9" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="ov2d-06-gridmask">
          <rect width="1080" height="1350" fill="url(#ov2d-06-gridfade)" />
        </mask>
      </defs>

      <rect width="1080" height="1350" fill="url(#ov2d-06-sky)" />

      {/* Garis konstruksi isometrik halus */}
      <g mask="url(#ov2d-06-gridmask)" stroke="#9DB6FF" strokeOpacity="0.12" strokeWidth="1.2">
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

      {/* Blok Muqarnas 3D safir malam */}
      <g>
        {sorted.map((b) => {
          const bx = originX - b.u * dx - b.v * dx;
          const by = originY + b.u * dy - b.v * dy;
          const heightPx = b.h * 92;
          const ty = by - heightPx;

          const topN = `${bx},${ty - dy}`;
          const topE = `${bx + dx},${ty}`;
          const topS = `${bx},${ty + dy}`;
          const topW = `${bx - dx},${ty}`;

          const botE = `${bx + dx},${by}`;
          const botS = `${bx},${by + dy}`;
          const botW = `${bx - dx},${by}`;

          const archTopY = ty + 34;
          const archBotY = Math.min(by - 14, ty + 148);
          const archX1 = bx - dx + 16;
          const archX2 = bx - 16;
          const archMidX = (archX1 + archX2) / 2;

          return (
            <g key={`${b.u}-${b.v}`}>
              <polygon
                points={`${topW} ${topS} ${botS} ${botW}`}
                fill="url(#ov2d-06-left)"
                stroke="#8EA8FF"
                strokeOpacity="0.22"
                strokeWidth="1.3"
              />
              <polygon
                points={`${topS} ${topE} ${botE} ${botS}`}
                fill="url(#ov2d-06-right)"
                stroke="#4D68D1"
                strokeOpacity="0.22"
                strokeWidth="1.2"
              />
              <polygon
                points={`${topN} ${topE} ${topS} ${topW}`}
                fill="url(#ov2d-06-top)"
                stroke="#A8BFFF"
                strokeOpacity="0.46"
                strokeWidth="1.5"
              />
              <line x1={bx} y1={ty + dy} x2={bx} y2={by + dy} stroke="#8EA8FF" strokeOpacity="0.20" strokeWidth="1.2" />

              {b.arch && heightPx > 180 ? (
                <path
                  d={`M ${archX1} ${archBotY} L ${archX1} ${archTopY + 34} Q ${archMidX} ${archTopY - 8} ${archX2} ${archTopY + 34 + dy * 0.45} L ${archX2} ${archBotY + dy * 0.45}`}
                  fill="#0D1644"
                  fillOpacity="0.34"
                  stroke="#99B3FF"
                  strokeOpacity="0.32"
                  strokeWidth="1.4"
                />
              ) : null}

              {b.accent ? (
                <>
                  <polyline
                    points={`${topW} ${topS} ${topE}`}
                    fill="none"
                    stroke={T.accent}
                    strokeWidth="4.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx={bx} cy={ty + dy} r="18" fill={T.accent} opacity="0.22" />
                  <circle cx={bx} cy={ty + dy} r="6.8" fill="#FFD18A" stroke="#FFFFFF" strokeWidth="2.4" />
                </>
              ) : null}
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/* ---------- 09. Bauhaus Quarter Eclipse (Interlocking Architectural Arcs & Blocks) ---------- */
const BgDarkBauhausEclipse: React.FC = () => (
  <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
    <defs>
      <linearGradient id="ov2d-09-sky" x1="10%" y1="0%" x2="90%" y2="100%">
        <stop offset="0%" stopColor="#0D1644" />
        <stop offset="52%" stopColor="#162362" />
        <stop offset="100%" stopColor="#213483" />
      </linearGradient>

      <linearGradient id="ov2d-09-arc1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#3854C4" stopOpacity="0.72" />
        <stop offset="100%" stopColor="#18276E" stopOpacity="0.88" />
      </linearGradient>

      <linearGradient id="ov2d-09-arc2" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#4A68DB" stopOpacity="0.62" />
        <stop offset="100%" stopColor="#121D54" stopOpacity="0.90" />
      </linearGradient>

      <linearGradient id="ov2d-09-pillar" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2C44A8" stopOpacity="0.72" />
        <stop offset="100%" stopColor="#0E1747" stopOpacity="0.92" />
      </linearGradient>

      <linearGradient id="ov2d-09-eclipse" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#F79420" stopOpacity="0" />
        <stop offset="35%" stopColor="#FFA630" stopOpacity="0.95" />
        <stop offset="72%" stopColor="#FFD28A" stopOpacity="1" />
        <stop offset="100%" stopColor="#FFA630" stopOpacity="0" />
      </linearGradient>

      <radialGradient id="ov2d-09-glow" cx="76%" cy="74%" r="36%">
        <stop offset="0%" stopColor="#FFA630" stopOpacity="0.24" />
        <stop offset="55%" stopColor="#3B57C9" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#162362" stopOpacity="0" />
      </radialGradient>
    </defs>

    <rect width="1080" height="1350" fill="url(#ov2d-09-sky)" />
    <rect width="1080" height="1350" fill="url(#ov2d-09-glow)" />

    {/* Garis konstruksi Swiss tipis di sisi kanan & bawah */}
    <g stroke="#9DB6FF" strokeOpacity="0.14" strokeWidth="1.3">
      <line x1="540" y1="680" x2="540" y2="1350" />
      <line x1="810" y1="420" x2="810" y2="1350" />
      <line x1="420" y1="950" x2="1080" y2="950" />
    </g>

    {/* Pilar vertikal kanan-belakang */}
    <rect
      x="810"
      y="560"
      width="270"
      height="790"
      fill="url(#ov2d-09-pillar)"
      stroke="#8EA8FF"
      strokeOpacity="0.22"
      strokeWidth="1.5"
    />

    {/* Seperempat lingkaran Bauhaus besar (kuadran kiri-atas dari pusat 1080,1350) */}
    <path
      d="M 1080 1350 L 1080 650 A 700 700 0 0 0 380 1350 Z"
      fill="url(#ov2d-09-arc1)"
      stroke="#9DB6FF"
      strokeOpacity="0.30"
      strokeWidth="2"
    />

    {/* Blok kapsul/setengah lingkaran geometris memotong di tengah-kanan */}
    <path
      d="M 810 950 L 810 680 A 270 270 0 0 1 1080 950 Z"
      fill="url(#ov2d-09-arc2)"
      stroke="#B8CCFF"
      strokeOpacity="0.36"
      strokeWidth="1.8"
    />

    {/* Monolit gelap melingkar (efek gerhana berlapis) */}
    <circle cx="810" cy="950" r="196" fill="#0F184B" stroke="#7E9BFF" strokeOpacity="0.32" strokeWidth="1.8" />
    <circle cx="810" cy="950" r="136" fill="#17256A" stroke="#9BB6FF" strokeOpacity="0.20" strokeWidth="1.4" />

    {/* Rim gerhana cahaya emas-tangerine melingkari seperempat atas-kiri monolit */}
    <path
      d="M 614 950 A 196 196 0 0 1 810 754"
      fill="none"
      stroke="url(#ov2d-09-eclipse)"
      strokeWidth="7"
      strokeLinecap="round"
    />
    {/* Gema garis cahaya sekunder */}
    <path
      d="M 594 950 A 216 216 0 0 1 810 734"
      fill="none"
      stroke="#FFA630"
      strokeOpacity="0.28"
      strokeWidth="2"
      strokeLinecap="round"
    />

    {/* Titik jangkar presisi Bauhaus */}
    <circle cx="810" cy="754" r="16" fill={T.accent} opacity="0.24" />
    <circle cx="810" cy="754" r="6.5" fill="#FFD699" />
    <circle cx="540" cy="950" r="4.5" fill="#9DB6FF" opacity="0.55" />
  </svg>
);

/* ---------- 10. Parametric Silk Mesh (28-Strand Mathematical Twisting Wave) ---------- */
const BgDarkParametricRibbon: React.FC = () => {
  const count = 28;
  const strands = Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1); // 0..1
    const spread = (t - 0.5) * 2; // -1..1

    // Kurva parametrik S-twist melengkung naik dari kiri-bawah ke kanan-tengah
    const x0 = -80 + t * 240;
    const y0 = 1390 + spread * 60;
    const cx1 = 360 + spread * 140;
    const cy1 = 1040 + spread * 190;
    const cx2 = 720 - spread * 120;
    const cy2 = 1060 - spread * 210;
    const x3 = 1140;
    const y3 = 640 + spread * 170;

    // Puncak cahaya amber jatuh lembut pada 3 helai tengah
    const distFromCrest = Math.abs(t - 0.56);
    const isCrest = distFromCrest < 0.065;
    const isNearCrest = distFromCrest < 0.14;

    return {
      i,
      d: `M ${x0.toFixed(1)} ${y0.toFixed(1)} C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${x3.toFixed(1)} ${y3.toFixed(1)}`,
      isCrest,
      isNearCrest,
      opacity: isCrest ? 0.92 : isNearCrest ? 0.52 : 0.16 + (1 - Math.abs(spread)) * 0.28,
      width: isCrest ? 2.6 : isNearCrest ? 1.8 : 1.35,
    };
  });

  return (
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <defs>
        <linearGradient id="ov2d-10-sky" x1="12%" y1="0%" x2="88%" y2="100%">
          <stop offset="0%" stopColor="#0D1644" />
          <stop offset="55%" stopColor="#162362" />
          <stop offset="100%" stopColor="#223585" />
        </linearGradient>

        <linearGradient id="ov2d-10-strand-blue" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3B57C9" stopOpacity="0.15" />
          <stop offset="48%" stopColor="#8AA7FF" stopOpacity="0.95" />
          <stop offset="85%" stopColor="#C9D8FF" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#5D7DF2" stopOpacity="0.20" />
        </linearGradient>

        <linearGradient id="ov2d-10-strand-gold" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F79420" stopOpacity="0.05" />
          <stop offset="42%" stopColor="#FFA630" stopOpacity="0.95" />
          <stop offset="76%" stopColor="#FFD699" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFA630" stopOpacity="0.15" />
        </linearGradient>

        <radialGradient id="ov2d-10-aura" cx="74%" cy="74%" r="48%">
          <stop offset="0%" stopColor="#3B58CC" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#243894" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#162362" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="ov2d-10-goldaura" cx="80%" cy="68%" r="28%">
          <stop offset="0%" stopColor="#FFA630" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFA630" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1080" height="1350" fill="url(#ov2d-10-sky)" />
      <rect width="1080" height="1350" fill="url(#ov2d-10-aura)" />
      <rect width="1080" height="1350" fill="url(#ov2d-10-goldaura)" />

      {/* 28 helai pita sutra parametrik */}
      <g fill="none" strokeLinecap="round">
        {strands.map((s) => (
          <path
            key={s.i}
            d={s.d}
            stroke={s.isCrest ? "url(#ov2d-10-strand-gold)" : "url(#ov2d-10-strand-blue)"}
            strokeOpacity={s.opacity}
            strokeWidth={s.width}
          />
        ))}
      </g>
    </svg>
  );
};

/* ---------- 11. Optical Prism Shards (Refracted Translucent Crystal Planes) ---------- */
const BgDarkPrismShards: React.FC = () => (
  <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
    <defs>
      <linearGradient id="ov2d-11-sky" x1="8%" y1="0%" x2="92%" y2="100%">
        <stop offset="0%" stopColor="#0C1440" />
        <stop offset="54%" stopColor="#162362" />
        <stop offset="100%" stopColor="#203280" />
      </linearGradient>

      <linearGradient id="ov2d-11-glass1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#5D7DF0" stopOpacity="0.30" />
        <stop offset="55%" stopColor="#273E9B" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#0E1747" stopOpacity="0.06" />
      </linearGradient>

      <linearGradient id="ov2d-11-glass2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8AA7FF" stopOpacity="0.34" />
        <stop offset="50%" stopColor="#2B44AB" stopOpacity="0.42" />
        <stop offset="100%" stopColor="#121D54" stopOpacity="0.22" />
      </linearGradient>

      <linearGradient id="ov2d-11-glass3" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.24" />
        <stop offset="35%" stopColor="#4665D9" stopOpacity="0.32" />
        <stop offset="100%" stopColor="#14205C" stopOpacity="0.64" />
      </linearGradient>

      <linearGradient id="ov2d-11-spec" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
        <stop offset="45%" stopColor="#9DB6FF" stopOpacity="0.38" />
        <stop offset="100%" stopColor="#9DB6FF" stopOpacity="0.04" />
      </linearGradient>

      <linearGradient id="ov2d-11-beam" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#F79420" stopOpacity="0" />
        <stop offset="32%" stopColor="#FFA630" stopOpacity="0.92" />
        <stop offset="68%" stopColor="#FFE0AD" stopOpacity="1" />
        <stop offset="100%" stopColor="#FFA630" stopOpacity="0" />
      </linearGradient>

      <radialGradient id="ov2d-11-caustic" cx="76%" cy="76%" r="34%">
        <stop offset="0%" stopColor="#FFA630" stopOpacity="0.24" />
        <stop offset="50%" stopColor="#4D6BE0" stopOpacity="0.20" />
        <stop offset="100%" stopColor="#162362" stopOpacity="0" />
      </radialGradient>
    </defs>

    <rect width="1080" height="1350" fill="url(#ov2d-11-sky)" />
    <rect width="1080" height="1350" fill="url(#ov2d-11-caustic)" />

    {/* Prisma 1 (paling belakang, miring -26°) */}
    <g transform="translate(650, 520) rotate(-26)">
      <rect width="580" height="460" rx="28" fill="url(#ov2d-11-glass1)" stroke="url(#ov2d-11-spec)" strokeWidth="2" />
    </g>

    {/* Prisma 2 (lapis tengah kiri) */}
    <g transform="translate(460, 820) rotate(-26)">
      <rect width="560" height="420" rx="28" fill="url(#ov2d-11-glass2)" stroke="url(#ov2d-11-spec)" strokeWidth="2.4" />
    </g>

    {/* Prisma 3 (potongan segitiga kristal tajam di tengah kanan) */}
    <polygon
      points="1120,620 680,980 1120,1260"
      fill="url(#ov2d-11-glass3)"
      stroke="#C4D4FF"
      strokeOpacity="0.46"
      strokeWidth="2.2"
    />

    {/* Prisma 4 (lapis depan bawah kanan) */}
    <g transform="translate(690, 955) rotate(-26)">
      <rect width="520" height="360" rx="24" fill="#131E57" fillOpacity="0.72" stroke="#9BB6FF" strokeOpacity="0.42" strokeWidth="2" />
    </g>

    {/* Sinar bias optik warna tangerine-gold membelah tepi prisma utama */}
    <line x1="590" y1="1054" x2="1080" y2="652" stroke="url(#ov2d-11-beam)" strokeWidth="5.5" strokeLinecap="round" />
    <line x1="620" y1="1078" x2="1080" y2="700" stroke="#FFA630" strokeOpacity="0.26" strokeWidth="1.8" />

    {/* Titik refraksi kristal */}
    <circle cx="680" cy="980" r="22" fill={T.accent} opacity="0.22" />
    <circle cx="680" cy="980" r="6" fill="#FFE0AD" />
  </svg>
);

/* ---------- 12. Kinetic Louvre Folds (3D Architectural Pleats + Warm Light Slit) ---------- */
const BgDarkLouvreSlats: React.FC = () => {
  // 14 bilah lipatan arsitektural vertikal-miring di sisi kanan & bawah kanan
  const slats = Array.from({ length: 14 }, (_, i) => {
    const x = 440 + i * 50;
    const topY = 1280 - i * 68;
    const isLightSlit = i === 7;
    const isNeighbor = i === 6 || i === 8;
    return { i, x, topY, isLightSlit, isNeighbor };
  });

  return (
    <svg viewBox="0 0 1080 1350" style={SVG_BASE} aria-hidden="true">
      <defs>
        <linearGradient id="ov2d-12-sky" x1="12%" y1="0%" x2="88%" y2="100%">
          <stop offset="0%" stopColor="#0D1644" />
          <stop offset="56%" stopColor="#162362" />
          <stop offset="100%" stopColor="#1F317D" />
        </linearGradient>

        {/* Gradien 3D per bilah (sisi terang kiri -> sisi gelap kanan = efek lipatan logam/beton) */}
        <linearGradient id="ov2d-12-pleat" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3B57C9" stopOpacity="0.78" />
          <stop offset="28%" stopColor="#263B96" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#0C1440" stopOpacity="0.96" />
        </linearGradient>

        <linearGradient id="ov2d-12-pleat-warm" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFA630" stopOpacity="0.46" />
          <stop offset="32%" stopColor="#2E46AB" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#0D1644" stopOpacity="0.96" />
        </linearGradient>

        <linearGradient id="ov2d-12-slit" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE0AD" stopOpacity="1" />
          <stop offset="45%" stopColor="#FFA630" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#F79420" stopOpacity="0.12" />
        </linearGradient>

        <radialGradient id="ov2d-12-glow" cx="76%" cy="72%" r="36%">
          <stop offset="0%" stopColor="#FFA630" stopOpacity="0.26" />
          <stop offset="55%" stopColor="#3853C2" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#162362" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1080" height="1350" fill="url(#ov2d-12-sky)" />
      <rect width="1080" height="1350" fill="url(#ov2d-12-glow)" />

      {/* Garis diagonal tipis pembatas kemiringan fasad */}
      <line x1="360" y1="1388" x2="1120" y2="354" stroke="#9DB6FF" strokeOpacity="0.24" strokeWidth="1.6" />

      {/* 14 bilah lipatan Louvre 3D berirama */}
      <g>
        {slats.map((s) => {
          const yL = s.topY;
          const yR = s.topY - 68;
          return (
            <g key={s.i}>
              <polygon
                points={`${s.x},${yL} ${s.x + 50},${yR} ${s.x + 50},1360 ${s.x},1360`}
                fill={s.isNeighbor ? "url(#ov2d-12-pleat-warm)" : "url(#ov2d-12-pleat)"}
              />
              {/* Punggung cahaya tipis di sisi kiri tiap lipatan */}
              <line
                x1={s.x}
                y1={yL}
                x2={s.x}
                y2={1360}
                stroke={s.isLightSlit ? "url(#ov2d-12-slit)" : "#9EB7FF"}
                strokeOpacity={s.isLightSlit ? 1 : 0.28}
                strokeWidth={s.isLightSlit ? 5 : 1.4}
              />
              {/* Tepi diagonal atas tiap bilah */}
              <line
                x1={s.x}
                y1={yL}
                x2={s.x + 50}
                y2={yR}
                stroke={s.isLightSlit ? "#FFD699" : "#BFD1FF"}
                strokeOpacity={s.isLightSlit ? 0.92 : 0.34}
                strokeWidth={s.isLightSlit ? 3 : 1.5}
              />
            </g>
          );
        })}
      </g>

      {/* Titik cahaya puncak pada celah Louvre fokus */}
      <circle cx="790" cy="804" r="22" fill={T.accent} opacity="0.26" />
      <circle cx="790" cy="804" r="6" fill="#FFE4B5" />
    </svg>
  );
};

/* ---------- 03, 04, 07, 08. Bespoke Dark Royal Indigo Architectural & Studio Plates ---------- */
const BgDarkPhotoPlate: React.FC<{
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
    {/* Veil mikro hanya menjaga kontras tepi footer & teks atas tanpa mematikan kilau cahaya */}
    <AbsoluteFill style={{ background: veil }} />
  </>
);

export const OaseV2DarkBackground: React.FC<{ id?: OaseV2DarkBgId }> = ({
  id = "dark-oase-horizon",
}) => {
  switch (id) {
    case "dark-oase-horizon":
      return <BgDarkOaseHorizon />;
    case "dark-shamsa-relief":
      return <BgDarkShamsaRelief />;
    case "photo-twilight-white-dome":
      return (
        <BgDarkPhotoPlate
          asset="brands/oasev2/backgrounds-dark/03-twilight-white-dome.jpg"
          objectPosition="center bottom"
          veil="linear-gradient(180deg, rgba(16,26,74,0.28) 0%, rgba(16,26,74,0.0) 26%, rgba(16,26,74,0.0) 78%, rgba(13,22,68,0.62) 100%)"
        />
      );
    case "photo-dark-cobalt-glass":
      return (
        <BgDarkPhotoPlate
          asset="brands/oasev2/backgrounds-dark/04-dark-cobalt-glass.jpg"
          objectPosition="center bottom"
          veil="linear-gradient(180deg, rgba(16,26,74,0.26) 0%, rgba(16,26,74,0.0) 26%, rgba(16,26,74,0.0) 78%, rgba(13,22,68,0.62) 100%)"
        />
      );
    case "dark-swiss-circuit":
      return <BgDarkSwissCircuit />;
    case "dark-muqarnas-vault":
      return <BgDarkMuqarnasVault />;
    case "photo-twilight-white-colonnade":
      return (
        <BgDarkPhotoPlate
          asset="brands/oasev2/backgrounds-dark/07-twilight-white-colonnade.jpg"
          objectPosition="center bottom"
          veil="linear-gradient(180deg, rgba(16,26,74,0.28) 0%, rgba(16,26,74,0.0) 26%, rgba(16,26,74,0.0) 78%, rgba(13,22,68,0.62) 100%)"
        />
      );
    case "photo-night-mushaf":
      return (
        <BgDarkPhotoPlate
          asset="brands/oasev2/backgrounds-dark/08-night-mushaf.jpg"
          objectPosition="center bottom"
          veil="linear-gradient(180deg, rgba(16,26,74,0.26) 0%, rgba(16,26,74,0.0) 26%, rgba(16,26,74,0.0) 78%, rgba(13,22,68,0.58) 100%)"
        />
      );
    case "dark-bauhaus-eclipse":
      return <BgDarkBauhausEclipse />;
    case "dark-parametric-ribbon":
      return <BgDarkParametricRibbon />;
    case "dark-prism-shards":
      return <BgDarkPrismShards />;
    case "dark-louvre-slats":
      return <BgDarkLouvreSlats />;
  }
};
