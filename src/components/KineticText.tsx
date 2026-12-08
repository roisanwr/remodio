import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { MOTION_SPRINGS } from "../design-system/motion";

interface KineticTextProps {
  text: string;
  delayFrames?: number;
  className?: string;
  style?: React.CSSProperties;
  staggerFrames?: number;
}

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  delayFrames = 0,
  className = "",
  style,
  staggerFrames = 3,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");

  return (
    <div className={`flex flex-wrap gap-x-[0.28em] gap-y-1 ${className}`} style={style}>
      {words.map((word, index) => {
        const wordFrame = frame - delayFrames - index * staggerFrames;
        const progress = spring({
          frame: wordFrame,
          fps,
          config: MOTION_SPRINGS.smooth,
        });

        const translateY = interpolate(progress, [0, 1], [36, 0]);
        const opacity = interpolate(progress, [0, 0.7], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <span key={`${word}-${index}`} className="inline-block overflow-hidden py-1">
            <span
              className="inline-block"
              style={{
                transform: `translateY(${translateY}px)`,
                opacity,
              }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </div>
  );
};
