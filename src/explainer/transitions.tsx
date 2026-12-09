import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";

type Kind = "fade" | "slide" | "zoom";
type Props = { kind: Kind };

/**
 * Scene tidak punya latar sendiri, jadi scene lama harus keluar dulu sebelum
 * scene baru masuk; kalau tidak, teks keduanya bertumpuk.
 */
const Swap: React.FC<TransitionPresentationComponentProps<Props>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps: { kind },
}) => {
  const entering = presentationDirection === "entering";
  const t = entering
    ? interpolate(presentationProgress, [0.5, 1], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : interpolate(presentationProgress, [0, 0.5], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const away = (1 - t) * (entering ? 1 : -1);

  return (
    <AbsoluteFill
      style={{
        opacity: t,
        translate:
          kind === "slide"
            ? `${away * 260}px 0px`
            : kind === "fade"
              ? `0px ${away * 60}px`
              : "0px 0px",
        scale: kind === "zoom" ? String(1 + away * 0.12) : "1",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const swap = (kind: Kind): TransitionPresentation<Props> => ({
  component: Swap,
  props: { kind },
});
