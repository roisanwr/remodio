import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { SAFE_AREAS } from "../design-system/motion";

export const SafeAreaOverlay: React.FC<{ visible?: boolean }> = ({ visible = false }) => {
  const { width, height } = useVideoConfig();
  if (!visible) return null;

  const isVertical = height > width;
  const inset = isVertical ? SAFE_AREAS.vertical : SAFE_AREAS.landscape;

  return (
    <AbsoluteFill className="pointer-events-none z-50">
      <div
        className="absolute border-2 border-dashed border-emerald-400/70"
        style={{
          top: inset.top,
          bottom: inset.bottom,
          left: inset.left,
          right: inset.right,
        }}
      >
        <span className="absolute -top-7 left-0 rounded bg-emerald-500/80 px-2 py-0.5 font-mono text-xs text-zinc-950">
          SAFE AREA ({isVertical ? "9:16" : "16:9"})
        </span>
      </div>
    </AbsoluteFill>
  );
};
