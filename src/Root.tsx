import React from "react";
import { Composition, Folder, Still, type CalculateMetadataFunction } from "remotion";
import { CarouselSlide, TOTAL_SLIDES } from "./carousel/Slide";
import { SLIDE, type CarouselMode } from "./carousel/theme";
import { GenericSlide } from "./carousel/GenericSlide";
import { CAROUSELS } from "./carousel/content";
import { BackgroundCatalogSlide } from "./carousel/BackgroundCatalogSlide";
import { DARK_BACKGROUNDS } from "./carousel/backgrounds";
import { MockupCatalogSlide } from "./carousel/MockupCatalogSlide";
import { MOCKUP_PRESETS } from "./carousel/mockups";
import { OaseV2BgCatalogSlide } from "./carousel/oasev2/BgCatalogSlide";
import { OaseV2DarkBgCatalogSlide } from "./carousel/oasev2/BgCatalogSlideDark";
import { OASEV2_BACKGROUNDS } from "./carousel/oasev2/backgrounds";
import { OASEV2_DARK_BACKGROUNDS } from "./carousel/oasev2/backgrounds-dark";
import { OASEV2_CAROUSELS } from "./carousel/oasev2/content";
import { OaseV2CarouselSlide } from "./carousel/oasev2/Slide";
import { OASEV2_SLIDE } from "./design-system/brand-oasev2";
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

      {(["terang", "gelap"] as CarouselMode[]).map((mode) => (
        <Folder key={mode} name={`Carousel-01-${mode}`}>
          {Array.from({ length: TOTAL_SLIDES }, (_, i) => (
            <Still
              key={i}
              id={`C01-${mode}-${i + 1}`}
              component={CarouselSlide}
              width={SLIDE.width}
              height={SLIDE.height}
              defaultProps={{ index: i + 1, mode }}
            />
          ))}
        </Folder>
      ))}

      {CAROUSELS.map((c) => (
        <Folder key={c.id} name={`Carousel-${c.slug}`}>
          {(["gelap", "terang"] as CarouselMode[]).flatMap((mode) =>
            c.slides.map((_, i) => (
              <Still
                key={`${mode}-${i}`}
                id={`${c.id}-${mode}-${i + 1}`}
                component={GenericSlide}
                width={SLIDE.width}
                height={SLIDE.height}
                defaultProps={{ carousel: c.id, index: i + 1, mode }}
              />
            )),
          )}
        </Folder>
      ))}

      <Folder name="Membera-Dark-Backgrounds">
        {DARK_BACKGROUNDS.flatMap((bg) => [
          <Still
            key={`preview-${bg.id}`}
            id={`BG-${bg.code}-${bg.id}-preview`}
            component={BackgroundCatalogSlide}
            width={SLIDE.width}
            height={SLIDE.height}
            defaultProps={{ bg: bg.id, variant: "preview" as const }}
          />,
          <Still
            key={`polos-${bg.id}`}
            id={`BG-${bg.code}-${bg.id}-polos`}
            component={BackgroundCatalogSlide}
            width={SLIDE.width}
            height={SLIDE.height}
            defaultProps={{ bg: bg.id, variant: "polos" as const }}
          />,
        ])}
      </Folder>

      <Folder name="Membera-Device-Mockups">
        {MOCKUP_PRESETS.flatMap((m) => [
          <Still
            key={`preview-${m.id}`}
            id={`MK-${m.code}-${m.id}-preview`}
            component={MockupCatalogSlide}
            width={SLIDE.width}
            height={SLIDE.height}
            defaultProps={{ preset: m.id, variant: "preview" as const }}
          />,
          <Still
            key={`transparan-${m.id}`}
            id={`MK-${m.code}-${m.id}-transparan`}
            component={MockupCatalogSlide}
            width={SLIDE.width}
            height={SLIDE.height}
            defaultProps={{ preset: m.id, variant: "transparan" as const }}
          />,
        ])}
      </Folder>

      <Folder name="OaseV2-SkyJuz-Backgrounds">
        {OASEV2_BACKGROUNDS.flatMap((bg) => [
          <Still
            key={`preview-${bg.id}`}
            id={`OaseV2-BG-${bg.code}-${bg.id}-preview`}
            component={OaseV2BgCatalogSlide}
            width={OASEV2_SLIDE.width}
            height={OASEV2_SLIDE.height}
            defaultProps={{ bg: bg.id, variant: "preview" as const }}
          />,
          <Still
            key={`polos-${bg.id}`}
            id={`OaseV2-BG-${bg.code}-${bg.id}-polos`}
            component={OaseV2BgCatalogSlide}
            width={OASEV2_SLIDE.width}
            height={OASEV2_SLIDE.height}
            defaultProps={{ bg: bg.id, variant: "polos" as const }}
          />,
        ])}
      </Folder>

      <Folder name="OaseV2-OasePill-Dark-Backgrounds">
        {OASEV2_DARK_BACKGROUNDS.flatMap((bg) => [
          <Still
            key={`dark-preview-${bg.id}`}
            id={`OaseV2-DarkBG-${bg.code}-${bg.id}-preview`}
            component={OaseV2DarkBgCatalogSlide}
            width={OASEV2_SLIDE.width}
            height={OASEV2_SLIDE.height}
            defaultProps={{ bg: bg.id, variant: "preview" as const }}
          />,
          <Still
            key={`dark-polos-${bg.id}`}
            id={`OaseV2-DarkBG-${bg.code}-${bg.id}-polos`}
            component={OaseV2DarkBgCatalogSlide}
            width={OASEV2_SLIDE.width}
            height={OASEV2_SLIDE.height}
            defaultProps={{ bg: bg.id, variant: "polos" as const }}
          />,
        ])}
      </Folder>

      {OASEV2_CAROUSELS.map((c) => (
        <Folder key={c.id} name={`OaseV2-Carousel-${c.slug}`}>
          {c.slides.map((_, i) => (
            <Still
              key={`sky-juz-${i}`}
              id={`OaseV2-${c.id}-sky-juz-${i + 1}`}
              component={OaseV2CarouselSlide}
              width={OASEV2_SLIDE.width}
              height={OASEV2_SLIDE.height}
              defaultProps={{ carouselId: c.id, index: i + 1 }}
            />
          ))}
        </Folder>
      ))}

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
