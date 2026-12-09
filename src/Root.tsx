import React from "react";
import { Composition, Folder, type CalculateMetadataFunction } from "remotion";
import { EngineStarter } from "./compositions/EngineStarter";
import { MemberaPromo99k } from "./compositions/MemberaPromo99k";
import { StoryboardSchema, type StoryboardProps } from "./schemas/storyboard";
import {
  MemberaPromoSchema,
  defaultMemberaPromoProps,
  type MemberaPromoProps,
} from "./schemas/memberaPromo";
import { MEMBERA_BRAND } from "./brands/membera";
import { TRANSITION_FRAMES } from "./design-system/motion";
import { calculateExplainerMetadata, Explainer } from "./explainer/Explainer";
import { galleryProps } from "./explainer/gallery";
import { ExplainerSchema } from "./explainer/schema";

const FPS = 30;

const defaultStoryboard: StoryboardProps = {
  title: "AI Video Engine Starter",
  backgroundColor: "#09090b",
  accentColor: "#38bdf8",
  textColor: "#f4f4f5",
  showSafeArea: false,
  scenes: [
    {
      id: "hook",
      eyebrow: "CODE-AS-VIDEO",
      headline: "Programmatic Motion Engine",
      subheadline: "Data-driven Remotion pipeline orchestrated by AI Coding Agents.",
      durationInSeconds: 3,
    },
    {
      id: "workflow",
      eyebrow: "ARCHITECTURE",
      headline: "Zod Schemas. Reusable Components.",
      subheadline: "Separate storyboard data from visual rendering for rapid iteration.",
      accentColor: "#a78bfa",
      durationInSeconds: 3.5,
    },
    {
      id: "qa",
      eyebrow: "VISUAL QA LOOP",
      headline: "Inspect Every Keyframe Before Render",
      subheadline: "Automated still captures verify layout, typography, and safe areas.",
      accentColor: "#34d399",
      durationInSeconds: 3.5,
    },
  ],
};

const calculateStoryboardMetadata: CalculateMetadataFunction<StoryboardProps> = ({
  props,
}) => {
  const totalSceneFrames = props.scenes.reduce(
    (sum, scene) => sum + Math.round(scene.durationInSeconds * FPS),
    0
  );
  const transitionOverlap = Math.max(0, props.scenes.length - 1) * TRANSITION_FRAMES;
  return {
    durationInFrames: Math.max(FPS, totalSceneFrames - transitionOverlap),
    fps: FPS,
  };
};

const calculateMemberaMetadata: CalculateMetadataFunction<MemberaPromoProps> = ({
  props,
}) => {
  const s = props.scenes;
  const totalSceneFrames =
    Math.round(s.hook.durationInSeconds * FPS) +
    Math.round(s.flip99k.durationInSeconds * FPS) +
    Math.round(s.starterPack.durationInSeconds * FPS) +
    Math.round(s.scaleUp.durationInSeconds * FPS) +
    Math.round(s.closing.durationInSeconds * FPS);
  const transitionOverlap = 4 * MEMBERA_BRAND.motion.transitionFrames;
  return {
    durationInFrames: Math.max(FPS, totalSceneFrames - transitionOverlap),
    fps: FPS,
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Props asli dikirim lewat `npm run render:explainer -- <slug>`. */}
      <Composition
        id="Explainer"
        component={Explainer}
        durationInFrames={900}
        fps={FPS}
        width={1080}
        height={1920}
        schema={ExplainerSchema}
        defaultProps={galleryProps}
        calculateMetadata={calculateExplainerMetadata}
      />

      <Folder name="Membera">
        <Composition
          id="MemberaPromo99k-9x16"
          component={MemberaPromo99k}
          durationInFrames={912}
          fps={FPS}
          width={1080}
          height={1920}
          schema={MemberaPromoSchema}
          defaultProps={defaultMemberaPromoProps}
          calculateMetadata={calculateMemberaMetadata}
        />
      </Folder>

      <Folder name="Starter-Templates">
        <Composition
          id="EngineStarter-16x9"
          component={EngineStarter}
          durationInFrames={270}
          fps={FPS}
          width={1920}
          height={1080}
          schema={StoryboardSchema}
          defaultProps={defaultStoryboard}
          calculateMetadata={calculateStoryboardMetadata}
        />
        <Composition
          id="EngineStarter-9x16"
          component={EngineStarter}
          durationInFrames={270}
          fps={FPS}
          width={1080}
          height={1920}
          schema={StoryboardSchema}
          defaultProps={defaultStoryboard}
          calculateMetadata={calculateStoryboardMetadata}
        />
      </Folder>
    </>
  );
};
