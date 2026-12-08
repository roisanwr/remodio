import { z } from "zod";
import { zColor } from "@remotion/zod-types";

export const SceneItemSchema = z.object({
  id: z.string(),
  eyebrow: z.string().default(""),
  headline: z.string(),
  subheadline: z.string().default(""),
  accentColor: zColor().optional(),
  durationInSeconds: z.number().min(1).max(30).default(3),
  /** Optional audio clip path under public/ (for future TTS/voiceover integration) */
  audioSrc: z.string().optional(),
  /** Optional SFX id from public/sfx/sfx-catalog.json */
  transitionSfx: z.string().optional(),
});

export const StoryboardSchema = z.object({
  title: z.string().default("AI Video Engine"),
  backgroundColor: zColor().default("#09090b"),
  accentColor: zColor().default("#38bdf8"),
  textColor: zColor().default("#f4f4f5"),
  showSafeArea: z.boolean().default(false),
  scenes: z.array(SceneItemSchema).min(1),
});

export type SceneItem = z.infer<typeof SceneItemSchema>;
export type StoryboardProps = z.infer<typeof StoryboardSchema>;
