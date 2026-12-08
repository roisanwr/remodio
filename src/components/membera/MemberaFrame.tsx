import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { MEMBERA_BRAND } from "../../brands/membera";
import { SAFE_AREAS } from "../../design-system/motion";

interface MemberaFrameProps {
  sceneIndex: number;
  totalScenes: number;
  sceneDurationInFrames: number;
  accentColor?: string;
  subtitle?: string;
  showSubtitles?: boolean;
  hideHeaderLogo?: boolean;
  children: React.ReactNode;
}

/**
 * Light-mode tech-classic canvas for Membera vertical (9:16) videos.
 * Respects platform safe areas and renders subtle architectural grid + top progress + optional VO subtitle.
 */
export const MemberaFrame: React.FC<MemberaFrameProps> = ({
  sceneIndex,
  totalScenes,
  sceneDurationInFrames,
  accentColor = MEMBERA_BRAND.colors.accent,
  subtitle,
  showSubtitles = true,
  hideHeaderLogo = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inset = SAFE_AREAS.vertical;
  const { colors } = MEMBERA_BRAND;

  const sceneProgress = interpolate(frame, [0, Math.max(1, sceneDurationInFrames - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtitleSpring = spring({
    frame: frame - 4,
    fps,
    config: MEMBERA_BRAND.motion.secondarySpring,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.background,
        color: colors.textPrimary,
      }}
    >
      {/* Subtle architectural tech-classic grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(15, 23, 42, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.045) 1px, transparent 1px)",
          backgroundSize: "54px 54px",
        }}
      />

      {/* Top-right soft emerald glow */}
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          width: 720,
          height: 720,
          top: -180,
          right: -220,
          background: `radial-gradient(circle, ${accentColor}22 0%, transparent 66%)`,
        }}
      />

      {/* Bottom-left soft mint glow */}
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          width: 620,
          height: 620,
          bottom: -140,
          left: -180,
          background: `radial-gradient(circle, ${MEMBERA_BRAND.colors.accentBright}16 0%, transparent 68%)`,
        }}
      />

      {/* Safe-Area Content Shell */}
      <AbsoluteFill
        style={{
          paddingTop: inset.top,
          paddingBottom: inset.bottom,
          paddingLeft: inset.left,
          paddingRight: inset.right,
        }}
        className="flex flex-col justify-between"
      >
        {/* Top Bar: Progress Segments + Brand Mark */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            {Array.from({ length: totalScenes }).map((_, idx) => {
              const fillWidth =
                idx < sceneIndex
                  ? "100%"
                  : idx === sceneIndex
                    ? `${Math.round(sceneProgress * 100)}%`
                    : "0%";

              return (
                <div
                  key={idx}
                  className="h-1.5 flex-1 overflow-hidden rounded-full"
                  style={{ backgroundColor: colors.border }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: fillWidth,
                      backgroundColor: accentColor,
                      opacity: idx < sceneIndex ? 0.45 : 1,
                    }}
                  />
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between">
            {!hideHeaderLogo ? (
              <div className="flex items-center gap-2.5">
                <Img
                  src={staticFile(MEMBERA_BRAND.assets.logoMark)}
                  style={{ height: 34, width: "auto", objectFit: "contain" }}
                />
                <span
                  className="text-xl font-extrabold tracking-tight"
                  style={{ color: colors.accentDeep }}
                >
                  membera
                </span>
              </div>
            ) : (
              <div />
            )}

            <div
              className="rounded-full border px-3.5 py-1 font-mono text-sm font-semibold tracking-wider"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
                color: colors.textMuted,
              }}
            >
              {String(sceneIndex + 1).padStart(2, "0")} / {String(totalScenes).padStart(2, "0")}
            </div>
          </div>
        </div>

        {/* Main Stage */}
        <div className="my-auto flex flex-col justify-center py-6">{children}</div>

        {/* Bottom Subtitle Pill (VO Caption) */}
        <div className="min-h-[104px] flex items-end">
          {showSubtitles && subtitle ? (
            <div
              className="w-full rounded-2xl border px-5 py-4 shadow-sm"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.92)",
                borderColor: colors.border,
                opacity: subtitleSpring,
                transform: `translateY(${interpolate(subtitleSpring, [0, 1], [16, 0])}px)`,
              }}
            >
              <p
                className="text-[26px] leading-snug font-semibold"
                style={{ color: colors.textPrimary }}
              >
                {subtitle}
              </p>
            </div>
          ) : (
            <div />
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
