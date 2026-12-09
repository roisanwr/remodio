import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import React, { useEffect, useMemo, useState } from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useDelayRender,
  useVideoConfig,
  type CalculateMetadataFunction,
} from "remotion";
import { Captions } from "./Captions";
import type { ExplainerProps } from "./schema";
import { buildPlan, captionPages, FPS, type ScenePlan } from "./timing";
import { BOX, COLORS, font } from "./theme";
import { swap } from "./transitions";
import { Background, ProgressBar } from "./ui";
import { SceneVisual } from "./visuals";

export const calculateExplainerMetadata: CalculateMetadataFunction<ExplainerProps> = ({
  props,
}) => ({
  durationInFrames: buildPlan(props).durationInFrames,
  fps: FPS,
});

/** Pengukuran teks hanya benar setelah font termuat. */
const useFontReady = () => {
  const { delayRender, continueRender } = useDelayRender();
  const [handle] = useState(() => delayRender("Memuat font"));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    font.waitUntilDone().then(() => {
      setReady(true);
      continueRender(handle);
    });
  }, [continueRender, handle]);
  return ready;
};

const SceneFrame: React.FC<{ entry: ScenePlan; accent: string }> = ({ entry, accent }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: BOX.left,
          width: BOX.width,
          top: BOX.top,
          height: BOX.height,
          // Dorongan kamera pelan.
          scale: String(
            interpolate(frame, [0, entry.durationInFrames], [0.975, 1], {
              extrapolateRight: "clamp",
            }),
          ),
        }}
      >
        <SceneVisual scene={entry.scene} accent={accent} cues={entry.cueFrames} />
      </div>
    </AbsoluteFill>
  );
};

const Music: React.FC<{ src: string; volume: number; plan: ScenePlan[] }> = ({
  src,
  volume,
  plan,
}) => {
  const { durationInFrames } = useVideoConfig();
  const spans = plan
    .filter((p) => p.audioSrc)
    .map((p) => [p.from + p.lead, p.from + p.lead + p.voiceFrames]);
  return (
    <Audio
      src={staticFile(src)}
      loop
      volume={(f) => {
        // Turun 8 frame sebelum suara, naik 12 frame sesudahnya.
        const duck = spans.reduce((max, [start, end]) => {
          const inside = Math.min((f - (start - 8)) / 8, (end + 12 - f) / 12);
          return Math.max(max, Math.min(1, Math.max(0, inside)));
        }, 0);
        const fadeOut = Math.min(1, Math.max(0, (durationInFrames - f) / 30));
        return volume * (1 - duck * 0.65) * fadeOut;
      }}
    />
  );
};

/** Bunyi yang mengikuti tiap kemunculan butir. */
const PER_CUE = ["mouse-click", "switch"];

const Soundtrack: React.FC<{ plan: ScenePlan[] }> = ({ plan }) => (
  <>
    {plan.map((entry) => (
      <React.Fragment key={entry.scene.id}>
        {entry.audioSrc ? (
          <Sequence from={entry.from + entry.lead} layout="none">
            <Audio src={staticFile(entry.audioSrc)} />
          </Sequence>
        ) : null}
        {entry.scene.sfx === "none"
          ? null
          : (PER_CUE.includes(entry.scene.sfx) ? entry.cueFrames : [0]).map((at, i) => (
              <Sequence key={`${at}-${i}`} from={entry.from + at} layout="none">
                <Audio src={staticFile(`sfx/${entry.scene.sfx}.wav`)} volume={0.3} />
              </Sequence>
            ))}
      </React.Fragment>
    ))}
  </>
);

export const Explainer: React.FC<ExplainerProps> = ({
  scenes,
  suara,
  aksen,
  musik,
  cekZona,
}) => {
  const ready = useFontReady();
  const plan = useMemo(() => buildPlan({ scenes, suara }).scenes, [scenes, suara]);
  const pages = useMemo(() => captionPages(plan), [plan]);

  if (!ready) return null;

  return (
    <AbsoluteFill style={{ color: COLORS.text, fontFamily: font.fontFamily }}>
      {cekZona ? <AbsoluteFill style={{ background: "#000" }} /> : <Background accent={aksen} />}
      <TransitionSeries>
        {plan.map((entry) => (
          <React.Fragment key={entry.scene.id}>
            {entry.transitionIn > 0 && entry.scene.transisi !== "cut" ? (
              <TransitionSeries.Transition
                presentation={swap(entry.scene.transisi)}
                timing={linearTiming({ durationInFrames: entry.transitionIn })}
              />
            ) : null}
            <TransitionSeries.Sequence
              name={entry.scene.id}
              durationInFrames={entry.durationInFrames}
            >
              <SceneFrame entry={entry} accent={aksen} />
            </TransitionSeries.Sequence>
          </React.Fragment>
        ))}
      </TransitionSeries>
      {cekZona ? null : <Captions pages={pages} accent={aksen} />}
      {cekZona ? null : <ProgressBar accent={aksen} />}
      <Soundtrack plan={plan} />
      {musik ? <Music src={musik.src} volume={musik.volume} plan={plan} /> : null}
    </AbsoluteFill>
  );
};
