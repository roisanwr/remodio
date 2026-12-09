import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { Scene } from "./schema";
import { BOX, COLORS } from "./theme";
import { cardStyle, Headline, Icon, Reveal, useReveal } from "./ui";

type Of<V extends Scene["visual"]> = Extract<Scene, { visual: V }>;
type VisualProps<V extends Scene["visual"]> = {
  scene: Of<V>;
  accent: string;
  cues: number[];
};

/** Judul di atas, isi di tengah sisa ruang. */
const Titled: React.FC<{ title: string; accent: string; children: React.ReactNode }> = ({
  title,
  accent,
  children,
}) => (
  <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 36 }}>
    <Headline text={title} accent={accent} max={80} />
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
      {children}
    </div>
  </div>
);

const Centered: React.FC<{ gap: number; children: React.ReactNode }> = ({ gap, children }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100%",
      gap,
      textAlign: "center",
    }}
  >
    {children}
  </div>
);

const HookTeks: React.FC<VisualProps<"hook-teks">> = ({ scene, accent, cues }) => {
  const frame = useCurrentFrame();
  const pop = useReveal(cues[0], "pop");
  return (
    <Centered gap={80}>
      {scene.data.ikon ? (
        <div style={{ scale: String(1 + pop * 0.12), rotate: `${Math.sin(frame / 18) * 5}deg` }}>
          <Icon name={scene.data.ikon} size={260} color={accent} />
        </div>
      ) : null}
      <Headline
        text={scene.layar}
        accent={accent}
        highlight={scene.data.sorot}
        max={140}
        animate={false}
      />
      <div style={{ height: 14, borderRadius: 7, background: accent, width: 120 + pop * 360 }} />
    </Centered>
  );
};

const AngkaBesar: React.FC<VisualProps<"angka-besar">> = ({ scene, accent, cues }) => {
  const frame = useCurrentFrame();
  const { angka, awalan, akhiran, desimal, label } = scene.data;
  const value = interpolate(frame, [cues[0], cues[0] + 30], [0, angka], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const text = `${awalan}${value.toLocaleString("id-ID", {
    minimumFractionDigits: desimal,
    maximumFractionDigits: desimal,
  })}${akhiran}`;
  const finalLength = `${awalan}${angka.toLocaleString("id-ID")}${akhiran}`.length + desimal;
  return (
    <Titled title={scene.layar} accent={accent}>
      <Reveal at={cues[0]} preset="pop" style={{ textAlign: "center" }}>
        <div
          style={{
            fontSize: Math.min(300, Math.floor((BOX.width * 1.55) / finalLength)),
            fontWeight: 800,
            color: accent,
            lineHeight: 1.1,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {text}
        </div>
        <div style={{ fontSize: 56, fontWeight: 700, color: COLORS.muted, lineHeight: 1.3 }}>
          {label}
        </div>
      </Reveal>
    </Titled>
  );
};

const Analogi: React.FC<VisualProps<"analogi">> = ({ scene, accent, cues }) => {
  const sides = [scene.data.kiri, scene.data.kanan];
  const tile = (index: number) => (
    <Reveal at={cues[index]} x={index === 0 ? -80 : 80} y={0} preset="pop">
      <div style={{ ...cardStyle, display: "flex", alignItems: "center", gap: 40, padding: 48 }}>
        <Icon name={sides[index].ikon} size={150} color={index === 0 ? COLORS.text : accent} />
        <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.2 }}>{sides[index].label}</div>
      </div>
    </Reveal>
  );
  return (
    <Titled title={scene.layar} accent={accent}>
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        {tile(0)}
        <Reveal at={cues[1]} style={{ textAlign: "center" }}>
          <div style={{ fontSize: 52, fontWeight: 700, color: accent }}>
            {scene.data.penghubung}
          </div>
        </Reveal>
        {tile(1)}
      </div>
    </Titled>
  );
};

const Alur: React.FC<VisualProps<"alur">> = ({ scene, accent, cues }) => {
  const dense = scene.data.node.length > 3;
  return (
  <Titled title={scene.layar} accent={accent}>
    <div style={{ display: "flex", flexDirection: "column" }}>
      {scene.data.node.map((node, i) => (
        <React.Fragment key={node.label}>
          {i > 0 ? <Connector at={cues[i]} accent={accent} height={dense ? 24 : 52} /> : null}
          <Reveal at={cues[i]} preset="snappy">
            <div
              style={{
                ...cardStyle,
                display: "flex",
                alignItems: "center",
                gap: 36,
                padding: dense ? "14px 36px" : "30px 44px",
              }}
            >
              <Icon name={node.ikon} size={dense ? 68 : 92} color={accent} />
              <div style={{ fontSize: dense ? 46 : 54, fontWeight: 700, lineHeight: 1.2 }}>{node.label}</div>
            </div>
          </Reveal>
        </React.Fragment>
      ))}
    </div>
  </Titled>
  );
};

const Connector: React.FC<{ at: number; accent: string; height: number }> = ({
  at,
  accent,
  height,
}) => {
  const p = useReveal(at - 6);
  return (
    <div style={{ height, display: "flex", justifyContent: "center" }}>
      <div style={{ width: 10, height: height * Math.min(1, p), background: accent, borderRadius: 5 }} />
    </div>
  );
};

const Banding: React.FC<VisualProps<"banding">> = ({ scene, accent, cues }) => {
  const column = (side: "kiri" | "kanan", index: number) => {
    const won = scene.data.unggul === side;
    return (
      <Reveal at={cues[index]} preset="snappy">
        <div
          style={{
            ...cardStyle,
            borderColor: won ? accent : COLORS.line,
            borderWidth: won ? 6 : 3,
            padding: 48,
          }}
        >
          <div style={{ fontSize: 64, fontWeight: 800, color: won ? accent : COLORS.text }}>
            {scene.data[side].judul}
          </div>
          <div style={{ fontSize: 48, fontWeight: 500, color: COLORS.muted, lineHeight: 1.35 }}>
            {scene.data[side].isi}
          </div>
        </div>
      </Reveal>
    );
  };
  return (
    <Titled title={scene.layar} accent={accent}>
      <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        {column("kiri", 0)}
        {column("kanan", 1)}
      </div>
    </Titled>
  );
};

const Items: React.FC<{ items: string[]; cues: number[]; accent: string }> = ({
  items,
  cues,
  accent,
}) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
    {items.map((item, i) => (
      <Reveal key={item} at={cues[i]} x={70} y={0} preset="snappy">
        <div style={{ ...cardStyle, display: "flex", alignItems: "center", gap: 34, padding: 38 }}>
          <div
            style={{
              flexShrink: 0,
              width: 88,
              height: 88,
              borderRadius: 44,
              background: accent,
              color: COLORS.bg,
              fontSize: 50,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {i + 1}
          </div>
          <div style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.25 }}>{item}</div>
        </div>
      </Reveal>
    ))}
  </div>
);

const Daftar: React.FC<VisualProps<"daftar">> = ({ scene, accent, cues }) => (
  <Titled title={scene.layar} accent={accent}>
    <Items items={scene.data.butir} cues={cues} accent={accent} />
  </Titled>
);

const Rangkuman: React.FC<VisualProps<"rangkuman">> = ({ scene, accent, cues }) => (
  <Titled title={scene.layar} accent={accent}>
    <Items items={scene.data.butir} cues={cues} accent={accent} />
  </Titled>
);

const GarisWaktu: React.FC<VisualProps<"garis-waktu">> = ({ scene, accent, cues }) => (
  <Titled title={scene.layar} accent={accent}>
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {scene.data.titik.map((point, i) => (
        <Reveal key={point.label} at={cues[i]} preset="snappy">
          <div style={{ display: "flex", gap: 40, borderLeft: `10px solid ${accent}`, paddingLeft: 44 }}>
            <div>
              <div style={{ fontSize: 52, fontWeight: 800, color: accent, lineHeight: 1.2 }}>{point.waktu}</div>
              <div style={{ fontSize: 46, fontWeight: 700, lineHeight: 1.25 }}>{point.label}</div>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </Titled>
);

const Potongan: React.FC<VisualProps<"potongan">> = ({ scene, accent, cues }) => {
  const { jenis, judul, baris } = scene.data;
  const line = (text: string, i: number) => {
    if (jenis === "chat") {
      const mine = i % 2 === 0;
      return (
        <div
          style={{
            alignSelf: mine ? "flex-end" : "flex-start",
            maxWidth: "90%",
            background: mine ? accent : COLORS.line,
            color: mine ? COLORS.bg : COLORS.text,
            borderRadius: 32,
            padding: "16px 30px",
            fontSize: 46,
            fontWeight: 700,
            lineHeight: 1.3,
          }}
        >
          {text}
        </div>
      );
    }
    return (
      <div
        style={{
          fontSize: 44,
          fontWeight: 700,
          lineHeight: 1.35,
          fontFamily: jenis === "kode" ? "Consolas, monospace" : undefined,
          whiteSpace: "pre-wrap",
          padding: jenis === "ui" ? "16px 26px" : 0,
          background: jenis === "ui" ? COLORS.bg : undefined,
          borderRadius: 22,
        }}
      >
        {text}
      </div>
    );
  };
  return (
    <Titled title={scene.layar} accent={accent}>
      <div style={{ ...cardStyle, padding: 32, display: "flex", flexDirection: "column", gap: 16 }}>
        {judul ? (
          <div style={{ fontSize: 44, fontWeight: 500, color: COLORS.muted }}>{judul}</div>
        ) : null}
        {baris.map((text, i) => (
          <Reveal
            key={`${i}-${text}`}
            at={cues[i]}
            y={24}
            style={{ display: "flex", flexDirection: "column" }}
          >
            {line(text, i)}
          </Reveal>
        ))}
      </div>
    </Titled>
  );
};

const Cta: React.FC<VisualProps<"cta">> = ({ scene, accent, cues }) => {
  const frame = useCurrentFrame();
  return (
    <Centered gap={64}>
      <Headline text={scene.layar} accent={accent} max={110} />
      <Reveal at={cues[0]} preset="pop">
        <div
          style={{
            background: accent,
            color: COLORS.bg,
            borderRadius: 999,
            padding: "34px 70px",
            fontSize: 56,
            fontWeight: 800,
            scale: String(1 + Math.sin(frame / 9) * 0.025),
          }}
        >
          {scene.data.tombol}
        </div>
      </Reveal>
      {scene.data.keterangan ? (
        <Reveal at={cues[0] + 8}>
          <div style={{ fontSize: 46, fontWeight: 500, color: COLORS.muted, lineHeight: 1.35 }}>
            {scene.data.keterangan}
          </div>
        </Reveal>
      ) : null}
    </Centered>
  );
};

export const SceneVisual: React.FC<{ scene: Scene; accent: string; cues: number[] }> = ({
  scene,
  accent,
  cues,
}) => {
  const shared = { accent, cues };
  switch (scene.visual) {
    case "hook-teks":
      return <HookTeks scene={scene} {...shared} />;
    case "angka-besar":
      return <AngkaBesar scene={scene} {...shared} />;
    case "analogi":
      return <Analogi scene={scene} {...shared} />;
    case "alur":
      return <Alur scene={scene} {...shared} />;
    case "banding":
      return <Banding scene={scene} {...shared} />;
    case "daftar":
      return <Daftar scene={scene} {...shared} />;
    case "garis-waktu":
      return <GarisWaktu scene={scene} {...shared} />;
    case "potongan":
      return <Potongan scene={scene} {...shared} />;
    case "rangkuman":
      return <Rangkuman scene={scene} {...shared} />;
    case "cta":
      return <Cta scene={scene} {...shared} />;
  }
};
