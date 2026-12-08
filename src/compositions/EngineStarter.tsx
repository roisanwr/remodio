import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import type { SceneItem, StoryboardProps } from "../schemas/storyboard";
import { MOTION_SPRINGS, SAFE_AREAS, TRANSITION_FRAMES } from "../design-system/motion";
import { KineticText } from "../components/KineticText";
import { SafeAreaOverlay } from "../components/SafeAreaOverlay";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
});

const SceneView: React.FC<{
  scene: SceneItem;
  index: number;
  total: number;
  backgroundColor: string;
  defaultAccent: string;
  textColor: string;
}> = ({ scene, index, total, backgroundColor, defaultAccent, textColor }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;
  const inset = isVertical ? SAFE_AREAS.vertical : SAFE_AREAS.landscape;
  const accent = scene.accentColor ?? defaultAccent;

  const badgeProgress = spring({
    frame,
    fps,
    config: MOTION_SPRINGS.snappy,
  });

  const subOpacity = interpolate(frame, [18, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subY = interpolate(frame, [18, 32], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lineScale = spring({
    frame: frame - 8,
    fps,
    config: MOTION_SPRINGS.smooth,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        color: textColor,
        fontFamily,
      }}
    >
      {/* Subtle architectural grid background */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Ambient radial glow */}
      <div
        className="absolute rounded-full blur-3xl"
        style={{
          width: isVertical ? 680 : 820,
          height: isVertical ? 680 : 820,
          background: `radial-gradient(circle, ${accent}24 0%, transparent 68%)`,
          top: isVertical ? "18%" : "-15%",
          right: isVertical ? "-20%" : "-10%",
        }}
      />

      {/* Main Content Container respecting Safe Area */}
      <AbsoluteFill
        style={{
          paddingTop: inset.top,
          paddingBottom: inset.bottom,
          paddingLeft: inset.left,
          paddingRight: inset.right,
        }}
        className="flex flex-col justify-between"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between">
          {scene.eyebrow ? (
            <div
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold tracking-wider uppercase"
              style={{
                opacity: badgeProgress,
                transform: `translateY(${interpolate(badgeProgress, [0, 1], [-12, 0])}px)`,
                color: accent,
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: accent }}
              />
              {scene.eyebrow}
            </div>
          ) : (
            <div />
          )}
          <div className="font-mono text-sm tracking-widest text-zinc-500">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </div>
        </div>

        {/* Center editorial typography */}
        <div className="my-auto flex flex-col gap-6">
          <div
            className="h-1.5 w-20 origin-left rounded-full"
            style={{
              backgroundColor: accent,
              transform: `scaleX(${lineScale})`,
            }}
          />

          <KineticText
            text={scene.headline}
            delayFrames={4}
            staggerFrames={3}
            className={
              isVertical
                ? "text-6xl leading-[1.08] font-extrabold tracking-tight"
                : "max-w-5xl text-7xl leading-[1.06] font-extrabold tracking-tight"
            }
          />

          {scene.subheadline && (
            <p
              className={
                isVertical
                  ? "max-w-2xl text-3xl leading-snug font-normal text-zinc-400"
                  : "max-w-3xl text-3xl leading-snug font-normal text-zinc-400"
              }
              style={{
                opacity: subOpacity,
                transform: `translateY(${subY}px)`,
              }}
            >
              {scene.subheadline}
            </p>
          )}
        </div>

        {/* Bottom progress track */}
        <div className="flex items-center gap-3">
          {Array.from({ length: total }).map((_, idx) => (
            <div
              key={idx}
              className="h-1 flex-1 overflow-hidden rounded-full bg-white/10"
            >
              <div
                className="h-full rounded-full"
                style={{
                  backgroundColor: idx <= index ? accent : "transparent",
                  width: idx < index ? "100%" : idx === index ? "100%" : "0%",
                  opacity: idx < index ? 0.45 : 1,
                }}
              />
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const EngineStarter: React.FC<StoryboardProps> = ({
  backgroundColor,
  accentColor,
  textColor,
  showSafeArea,
  scenes,
}) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor }}>
      <TransitionSeries>
        {scenes.map((scene, index) => (
          <React.Fragment key={scene.id}>
            <TransitionSeries.Sequence
              durationInFrames={Math.round(scene.durationInSeconds * fps)}
            >
              <SceneView
                scene={scene}
                index={index}
                total={scenes.length}
                backgroundColor={backgroundColor}
                defaultAccent={accentColor}
                textColor={textColor}
              />
            </TransitionSeries.Sequence>
            {index < scenes.length - 1 && (
              <TransitionSeries.Transition
                presentation={slide({ direction: "from-right" })}
                timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
              />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
      <SafeAreaOverlay visible={showSafeArea} />
    </AbsoluteFill>
  );
};
