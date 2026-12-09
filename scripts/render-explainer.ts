/**
 * npm run render:explainer -- <slug> [--draft] [--tanpa-suara]
 * Render lalu normalisasi audio ke -14 LUFS.
 */
import { renderMedia, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
import {
  buildProps,
  fail,
  ffmpeg,
  hasFlag,
  readStoryboard,
  slugFromArgs,
  staleScenes,
  videoDir,
} from "./lib/common";
import { bundleProject } from "./lib/remotion";

const normalize = (input: string, output: string) => {
  const target = "I=-14:TP=-1.5:LRA=11";
  const { stderr } = ffmpeg(["-i", input, "-af", `loudnorm=${target}:print_format=json`, "-f", "null", "-"]);
  const stats = JSON.parse(stderr.slice(stderr.lastIndexOf("{"), stderr.lastIndexOf("}") + 1));
  if (!Number.isFinite(Number(stats.input_i))) {
    fs.copyFileSync(input, output);
    return;
  }
  ffmpeg([
    "-i",
    input,
    "-c:v",
    "copy",
    "-af",
    `loudnorm=${target}:measured_I=${stats.input_i}:measured_TP=${stats.input_tp}:measured_LRA=${stats.input_lra}:measured_thresh=${stats.input_thresh}:offset=${stats.target_offset}:linear=true`,
    "-c:a",
    "aac",
    "-b:a",
    "192k",
    "-ar",
    "48000",
    "-movflags",
    "+faststart",
    output,
  ]);
};

const main = async () => {
  const slug = slugFromArgs();
  const storyboard = readStoryboard(slug);
  const stale = staleScenes(slug, storyboard);
  if (stale.length && !hasFlag("tanpa-suara")) {
    fail(
      `Suara belum ada/usang untuk: ${stale.map((s) => s.id).join(", ")}\nJalankan: npm run voice -- ${slug}`,
    );
  }

  const inputProps = buildProps(slug, storyboard);
  const outDir = path.join(videoDir(slug), "out");
  fs.mkdirSync(outDir, { recursive: true });
  const raw = path.join(outDir, "raw.mp4");
  const final = path.join(outDir, hasFlag("draft") ? "draft.mp4" : `${slug}.mp4`);

  const serveUrl = await bundleProject();
  const composition = await selectComposition({ serveUrl, id: "Explainer", inputProps });
  let shown = -1;
  await renderMedia({
    composition,
    serveUrl,
    inputProps,
    codec: "h264",
    colorSpace: "bt709",
    imageFormat: "jpeg",
    jpegQuality: 92,
    crf: 18,
    scale: hasFlag("draft") ? 0.5 : 1,
    outputLocation: raw,
    onProgress: ({ progress }) => {
      const step = Math.floor(progress * 10);
      if (step > shown) {
        shown = step;
        console.log(`render ${step * 10}%`);
      }
    },
  });

  const mixed = path.join(outDir, "mixed.mp4");
  normalize(raw, mixed);
  fs.rmSync(raw);
  let saved = final;
  try {
    fs.renameSync(mixed, final);
  } catch {
    // Windows menolak menimpa file yang sedang dibuka pemutar video.
    saved = final.replace(/\.mp4$/, "-baru.mp4");
    fs.renameSync(mixed, saved);
    console.log(`${path.basename(final)} sedang dipakai program lain; disimpan dengan nama lain.`);
  }
  console.log(`Selesai: ${path.relative(process.cwd(), saved)}`);
};

main().catch((error) => fail(error instanceof Error ? error.stack ?? error.message : String(error)));
