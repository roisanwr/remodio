import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CreditCard,
  FileSpreadsheet,
  KeyRound,
  QrCode,
  Send,
  Store,
  Ticket,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { MEMBERA, MEMBERA_GRADIENT } from "../design-system/brand-membera";
import { CarouselBackground, type DarkBackgroundId } from "./backgrounds";
import { SLIDE, THEMES, type CarouselMode, type CarouselTheme } from "./theme";

const { fontFamily } = loadFont("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin"],
});

export const TOTAL_SLIDES = 7;

export type SlideProps = { index: number; mode: CarouselMode };

/* ---------- potongan kecil ---------- */

export const Em: React.FC<{ t: CarouselTheme; children: React.ReactNode }> = ({ t, children }) =>
  t.marker ? (
    <span
      style={{
        background: `linear-gradient(transparent 58%, ${MEMBERA.amber} 58% 93%, transparent 93%)`,
        padding: "0 0.07em",
        margin: "0 -0.07em",
      }}
    >
      {children}
    </span>
  ) : (
    <span style={{ color: t.accent }}>{children}</span>
  );

export const Headline: React.FC<{ t: CarouselTheme; size?: number; children: React.ReactNode }> = ({
  t,
  size = 108,
  children,
}) => (
  <div
    style={{
      fontSize: size,
      fontWeight: 800,
      lineHeight: 1.04,
      letterSpacing: "-0.035em",
      color: t.text,
    }}
  >
    {children}
  </div>
);

export const Body: React.FC<{ t: CarouselTheme; children: React.ReactNode }> = ({ t, children }) => (
  <div style={{ fontSize: 46, lineHeight: 1.35, fontWeight: 500, color: t.muted, maxWidth: 800 }}>
    {children}
  </div>
);

export const IconCircle: React.FC<{ t: CarouselTheme; Icon: LucideIcon; size?: number }> = ({
  t,
  Icon,
  size = 84,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      background: t.iconBg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }}
  >
    <Icon size={size * 0.5} color={t.iconFg} strokeWidth={2.4} />
  </div>
);

/* ---------- kerangka ---------- */

export const Frame: React.FC<{
  t: CarouselTheme;
  index: number;
  total?: number;
  showHint: boolean;
  bg?: DarkBackgroundId;
  overlay?: React.ReactNode;
  children: React.ReactNode;
}> = ({ t, index, total = TOTAL_SLIDES, showHint, bg = "watermark-classic", overlay, children }) => (
  <AbsoluteFill style={{ background: t.bg, fontFamily, color: t.text }}>
    <CarouselBackground id={bg} t={t} index={index} />
    {overlay}
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 10,
        padding: `76px ${SLIDE.pad}px 72px`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Img src={staticFile(t.mark)} style={{ height: 56 }} />
        <div style={{ fontSize: 32, fontWeight: 700, color: t.muted, letterSpacing: "0.04em" }}>
          {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", paddingTop: 60, paddingBottom: 30 }}>
        {children}
      </div>

      {/* footer */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {total <= 10 ? (
          <div style={{ display: "flex", gap: 14 }}>
            {Array.from({ length: total }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: i + 1 === index ? 52 : 16,
                  height: 16,
                  borderRadius: 8,
                  background: i + 1 === index ? t.accent : t.dim,
                }}
              />
            ))}
          </div>
        ) : (
          <div style={{ width: 280, height: 14, borderRadius: 7, background: t.dim, overflow: "hidden" }}>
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
          <div style={{ display: "flex", alignItems: "center", gap: 14, color: t.muted }}>
            <span style={{ fontSize: 32, fontWeight: 700 }}>Geser</span>
            <ArrowRight size={40} strokeWidth={2.6} />
          </div>
        ) : null}
      </div>
    </div>
  </AbsoluteFill>
);

/* ---------- slide ---------- */

const S1: React.FC<{ t: CarouselTheme }> = ({ t }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
    <Headline t={t} size={132}>
      Aplikasi gym itu <Em t={t}>mahal &amp; ribet.</Em>
    </Headline>
    <div style={{ height: 56 }} />
    <Body t={t}>Yakin? Atau belum tahu cara yang simpel?</Body>
    <div style={{ height: 70 }} />
    <div
      style={{
        width: 132,
        height: 132,
        borderRadius: 66,
        background: t.chipBg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <ArrowRight size={68} color={t.chipText} strokeWidth={2.8} />
    </div>
  </div>
);

const S2: React.FC<{ t: CarouselTheme }> = ({ t }) => (
  <>
    <Headline t={t}>
      Nggak perlu bayar <Em t={t}>programmer.</Em>
    </Headline>
    <div style={{ height: 40 }} />
    <Body t={t}>Nggak usah bikin dari nol. Tinggal pakai, langsung jalan.</Body>
    <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
      <div
        style={{
          background: t.card,
          border: `3px solid ${t.line}`,
          borderRadius: 48,
          padding: "46px 56px",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            background: t.chipBg,
            color: t.chipText,
            fontSize: 36,
            fontWeight: 800,
            padding: "14px 28px",
            borderRadius: 40,
          }}
        >
          <Zap size={34} strokeWidth={2.6} /> Harga soft opening
        </div>
        <div
          style={{
            marginTop: 30,
            fontSize: 70,
            fontWeight: 700,
            color: t.muted,
            textDecoration: "line-through",
            textDecorationColor: MEMBERA.alert,
            textDecorationThickness: 7,
            whiteSpace: "nowrap",
          }}
        >
          Rp 250rb
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 14, flexWrap: "nowrap" }}>
          <span style={{ fontSize: 160, fontWeight: 800, letterSpacing: "-0.04em", color: t.text, whiteSpace: "nowrap" }}>
            Rp 99rb
          </span>
          <span style={{ fontSize: 46, fontWeight: 700, color: t.muted, whiteSpace: "nowrap" }}>/bulan</span>
        </div>
      </div>
    </div>
  </>
);

const Device: React.FC<{
  t: CarouselTheme;
  w: number;
  h: number;
  r: number;
  style?: React.CSSProperties;
}> = ({ t, w, h, r, style }) => (
  <div
    style={{
      width: w,
      height: h,
      borderRadius: r,
      background: t.card,
      border: `10px solid ${t.text}`,
      padding: 14,
      boxSizing: "border-box",
      ...style,
    }}
  >
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: r - 20,
        background: MEMBERA_GRADIENT,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <QrCode size={Math.min(w, h) * 0.38} color={MEMBERA.cream} strokeWidth={1.8} />
    </div>
  </div>
);

const S3: React.FC<{ t: CarouselTheme }> = ({ t }) => (
  <>
    <Headline t={t}>
      Nggak butuh <Em t={t}>komputer mahal.</Em>
    </Headline>
    <div style={{ height: 40 }} />
    <Body t={t}>Buka dari HP atau tablet di meja aja sudah cukup.</Body>
    <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "relative", width: 900, height: 590 }}>
        <Device t={t} w={700} h={480} r={48} style={{ position: "absolute", left: 0, top: 80 }} />
        <Device t={t} w={310} h={560} r={54} style={{ position: "absolute", left: 560, top: 10 }} />
      </div>
    </div>
  </>
);

const Scatter: React.FC<{
  t: CarouselTheme;
  Icon: LucideIcon;
  label: string;
  left: number;
  top: number;
  rot: number;
}> = ({ t, Icon, label, left, top, rot }) => (
  <div
    style={{
      position: "absolute",
      left,
      top,
      transform: `rotate(${rot}deg)`,
      background: t.card,
      border: `3px solid ${t.line}`,
      borderRadius: 32,
      padding: "26px 34px",
      display: "flex",
      alignItems: "center",
      gap: 22,
      fontSize: 46,
      fontWeight: 700,
      color: t.text,
      boxShadow: "0 18px 40px rgba(6,32,30,0.10)",
    }}
  >
    <Icon size={46} color={t.accent} strokeWidth={2.2} />
    {label}
  </div>
);

const S4: React.FC<{ t: CarouselTheme }> = ({ t }) => (
  <>
    <Headline t={t}>
      Datamu <Em t={t}>tersebar</Em> di mana-mana?
    </Headline>
    <div style={{ flex: 1, position: "relative" }}>
      <Scatter t={t} Icon={BookOpen} label="Absen di buku" left={0} top={40} rot={-5} />
      <Scatter t={t} Icon={FileSpreadsheet} label="Member di Excel" left={300} top={200} rot={4} />
      <Scatter t={t} Icon={CreditCard} label="Kartu fisik" left={20} top={370} rot={3} />
      <Scatter t={t} Icon={Store} label="Tiap cabang catatannya beda" left={60} top={540} rot={-3} />
    </div>
  </>
);

const Row: React.FC<{ t: CarouselTheme; Icon: LucideIcon; label: string; last?: boolean }> = ({
  t,
  Icon,
  label,
  last,
}) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 30,
      padding: "38px 0",
      borderBottom: last ? "none" : `3px solid ${t.line}`,
    }}
  >
    <IconCircle t={t} Icon={Icon} size={80} />
    <div style={{ fontSize: 40, fontWeight: 700, color: t.text, lineHeight: 1.15 }}>{label}</div>
  </div>
);

const S5: React.FC<{ t: CarouselTheme }> = ({ t }) => (
  <>
    <Headline t={t}>
      Jadikan <Em t={t}>satu tempat.</Em>
    </Headline>
    <div style={{ height: 50 }} />
    <div
      style={{
        background: t.card,
        border: `3px solid ${t.line}`,
        borderRadius: 48,
        padding: "10px 48px",
      }}
    >
      <Row t={t} Icon={QrCode} label="Masuk pakai QR di HP" />
      <Row t={t} Icon={Ticket} label="Kuota sesi kepotong otomatis" />
      <Row t={t} Icon={KeyRound} label="Hak akses staf diatur" />
      <Row t={t} Icon={Store} label="Banyak cabang? Tetap satu layar" last />
    </div>
  </>
);

const MiniApp: React.FC<{ t: CarouselTheme; color: string; big?: boolean; label?: string }> = ({
  t,
  color,
  big,
  label,
}) => {
  const w = big ? 300 : 230;
  const h = big ? 470 : 360;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      <div
        style={{
          width: w,
          height: h,
          borderRadius: 46,
          background: t.card,
          border: `${big ? 10 : 6}px solid ${big ? color : t.line}`,
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        <div style={{ height: "28%", background: color, padding: 24, boxSizing: "border-box" }}>
          <div
            style={{
              width: big ? 62 : 46,
              height: big ? 62 : 46,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.9)",
            }}
          />
        </div>
        <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
          {[0.9, 0.65, 0.8].map((wd, i) => (
            <div
              key={i}
              style={{ height: big ? 24 : 18, width: `${wd * 100}%`, borderRadius: 12, background: t.line }}
            />
          ))}
          <div
            style={{
              marginTop: 14,
              height: big ? 70 : 52,
              borderRadius: 18,
              background: color,
            }}
          />
        </div>
      </div>
      {label ? (
        <div
          style={{
            background: t.chipBg,
            color: t.chipText,
            fontSize: 34,
            fontWeight: 800,
            padding: "10px 26px",
            borderRadius: 30,
          }}
        >
          {label}
        </div>
      ) : (
        <div style={{ height: 52 }} />
      )}
    </div>
  );
};

const S6: React.FC<{ t: CarouselTheme }> = ({ t }) => (
  <>
    <Headline t={t} size={100}>
      Pakai <Em t={t}>identitas gym</Em> kamu sendiri.
    </Headline>
    <div style={{ height: 36 }} />
    <Body t={t}>Warna dan tampilan sesuai brand gym kamu. Nggak numpang nama orang lain.</Body>
    <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 28 }}>
      <MiniApp t={t} color="#F97316" />
      <MiniApp t={t} color={MEMBERA.emerald} big label="Gym kamu" />
      <MiniApp t={t} color="#6366F1" />
    </div>
  </>
);

export const Pill: React.FC<{ t: CarouselTheme; Icon: LucideIcon; label: string; fill?: boolean }> = ({
  t,
  Icon,
  label,
  fill,
}) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 16,
      padding: "24px 40px",
      borderRadius: 60,
      fontSize: 40,
      fontWeight: 800,
      background: fill ? t.chipBg : "transparent",
      color: fill ? t.chipText : t.text,
      border: fill ? "none" : `4px solid ${t.text}`,
    }}
  >
    <Icon size={42} strokeWidth={2.6} /> {label}
  </div>
);

const S7: React.FC<{ t: CarouselTheme }> = ({ t }) => (
  <>
    <Headline t={t} size={86}>
      Simpel di <Em t={t}>staf.</Em>
      <br />
      Nyaman di <Em t={t}>member.</Em>
      <br />
      Tenang di <Em t={t}>owner.</Em>
    </Headline>
    <div style={{ height: 44 }} />
    <Body t={t}>Save postingan ini, atau DM buat tanya-tanya dulu.</Body>
    <div style={{ height: 44 }} />
    <div style={{ display: "flex", gap: 24 }}>
      <Pill t={t} Icon={Bookmark} label="Save" fill />
      <Pill t={t} Icon={Send} label="DM kami" />
    </div>
    <div style={{ flex: 1, display: "flex", alignItems: "flex-end", paddingBottom: 36 }}>
      <Img src={staticFile(t.logo)} style={{ height: 132 }} />
    </div>
  </>
);

export const CarouselSlide: React.FC<SlideProps> = ({ index, mode }) => {
  const t = THEMES[mode];
  const Body_ = [S1, S2, S3, S4, S5, S6, S7][index - 1];
  return (
    <Frame t={t} index={index} showHint={index < TOTAL_SLIDES}>
      <Body_ t={t} />
    </Frame>
  );
};
