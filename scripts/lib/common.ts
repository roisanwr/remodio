import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import {
  ExplainerSchema,
  StoryboardSchema,
  type ExplainerProps,
  type Scene,
  type SceneVoice,
  type Storyboard,
} from "../../src/explainer/schema";

export const ROOT = process.cwd();

export const fail = (message: string): never => {
  console.error(message);
  process.exit(1);
};

export const slugFromArgs = () => {
  const slug = process.argv.slice(2).find((a) => !a.startsWith("--"));
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
    return fail("Beri nama folder di videos/, contoh: npm run check -- kenapa-langit-biru");
  }
  return slug;
};

export const hasFlag = (name: string) => process.argv.includes(`--${name}`);

export const videoDir = (slug: string) => path.join(ROOT, "videos", slug);

export const readStoryboard = (slug: string): Storyboard => {
  const file = path.join(videoDir(slug), "storyboard.json");
  if (!fs.existsSync(file)) fail(`Tidak ada ${file}`);
  const result = StoryboardSchema.safeParse(JSON.parse(fs.readFileSync(file, "utf8")));
  if (!result.success) {
    return fail(
      `storyboard.json tidak valid:\n${result.error.issues
        .map((i) => `  - ${i.path.join(".")}: ${i.message}`)
        .join("\n")}`,
    );
  }
  return result.data;
};

export type VoiceEntry = SceneVoice & {
  hash: string;
  seed: number;
  match: number;
  notes: string[];
};

export const readVoice = (slug: string): Record<string, VoiceEntry> => {
  const file = path.join(videoDir(slug), "voice.json");
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
};

/** Berubah bila narasi atau pengaturan suara berubah. */
export const voiceHash = (storyboard: Storyboard, scene: Scene) =>
  createHash("sha1")
    .update(JSON.stringify([scene.ucap, scene.tulis ?? "", storyboard.suaraTts]))
    .digest("hex")
    .slice(0, 12);

/** Scene yang suaranya belum ada atau sudah usang. */
export const staleScenes = (slug: string, storyboard: Storyboard) => {
  const voice = readVoice(slug);
  return storyboard.scenes.filter((scene) => {
    const entry = voice[scene.id];
    return (
      !entry ||
      entry.hash !== voiceHash(storyboard, scene) ||
      !fs.existsSync(path.join(ROOT, "public", entry.src))
    );
  });
};

export const buildProps = (slug: string, storyboard: Storyboard): ExplainerProps => {
  const stale = new Set(staleScenes(slug, storyboard).map((s) => s.id));
  const suara = Object.fromEntries(
    Object.entries(readVoice(slug)).filter(([id]) => !stale.has(id)),
  );
  return ExplainerSchema.parse({ ...storyboard, suara });
};

export const run = (command: string, args: string[]) => {
  const result = spawnSync(command, args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  if (result.status !== 0) {
    throw new Error(`${command} gagal:\n${result.stderr || result.error?.message}`);
  }
  return { stdout: result.stdout, stderr: result.stderr };
};

export const ffmpeg = (args: string[]) => run("ffmpeg", ["-hide_banner", "-y", ...args]);

export const durationOf = (file: string) =>
  Number(
    run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file])
      .stdout,
  );
