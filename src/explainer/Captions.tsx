import React from "react";
import { useCurrentFrame } from "remotion";
import type { CaptionPage } from "./timing";
import { BOX, COLORS } from "./theme";

/** Satu layer di luar TransitionSeries, memakai frame global. */
export const Captions: React.FC<{ pages: CaptionPage[]; accent: string }> = ({
  pages,
  accent,
}) => {
  const frame = useCurrentFrame();
  const page = pages.find((p) => frame >= p.from && frame < p.to);
  if (!page) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: BOX.left,
        width: BOX.width,
        top: BOX.captionTop,
        height: BOX.captionHeight,
        display: "flex",
        flexWrap: "wrap",
        alignContent: "center",
        justifyContent: "center",
        columnGap: "0.28em",
        fontSize: 66,
        fontWeight: 800,
        lineHeight: 1.25,
      }}
    >
      {page.words.map((word, i) => {
        const next = page.words[i + 1];
        const active = frame >= word.from && frame < (next ? next.from : page.to);
        return (
          <span
            key={`${word.from}-${i}`}
            style={{
              color: active ? accent : COLORS.text,
              textShadow: "0 4px 18px rgba(0,0,0,0.85)",
            }}
          >
            {word.text}
          </span>
        );
      })}
    </div>
  );
};
