/**
 * npm run qa -- <slug>
 * npm run qa -- --galeri        (periksa komponen tanpa video)
 * Hasil: videos/<slug>/qa.md dan videos/<slug>/out/qa/{*.png,contact-sheet.png}
 */
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { galleryProps } from "../src/explainer/gallery";
import type { ExplainerProps } from "../src/explainer/schema";
import { CAPTION_TOP, SAFE } from "../src/explainer/theme-layout";
import { buildPlan, FPS } from "../src/explainer/timing";
import {
  buildProps,
  fail,
  ffmpeg,
  hasFlag,
  readStoryboard,
  ROOT,
  run,
  slugFromArgs,
  videoDir,
} from "./lib/common";
import { bundleProject } from "./lib/remotion";
import { checkRules, formatFindings, type Finding } from "./lib/rules";

const findings: Finding[] = [];
const facts: string[] = [];
const error = (message: string) => findings.push({ level: "error", message });
const warn = (message: string) => findings.push({ level: "warn", message });

const checkTypes = () => {
  const tsc = path.join(ROOT, "node_modules", "typescript", "bin", "tsc");
  const result = spawnSync(process.execPath, [tsc, "--noEmit"], { encoding: "utf8" });
  if (result.status !== 0) error(`typecheck gagal:\n${result.stdout}`);
  else facts.push("typecheck lolos");
};

const checkFontSizes = () => {
  const dir = path.join(ROOT, "src", "explainer");
  let small = 0;
  for (const name of fs.readdirSync(dir)) {
    const source = fs.readFileSync(path.join(dir, name), "utf8");
    for (const match of source.matchAll(/fontSize:\s*(\d+)/g)) {
      if (Number(match[1]) < 44) {
        small++;
        error(`src/explainer/${name}: fontSize ${match[1]} di bawah 44`);
      }
    }
  }
  if (!small) facts.push("semua fontSize literal di src/explainer ≥44px");
};

/** Di latar hitam polos, apa pun yang terang di luar zona aman adalah pelanggaran. */
const outsideSafeZone = (image: string) => {
  // Mode cekZona menyembunyikan caption, jadi apa pun di jalurnya akan bertabrakan.
  const strips = {
    "jalur caption": `1080:${1920 - SAFE.bottom - CAPTION_TOP}:0:${CAPTION_TOP}`,
    atas: `1080:${SAFE.top}:0:0`,
    bawah: `1080:${SAFE.bottom}:0:${1920 - SAFE.bottom}`,
    kiri: `${SAFE.left}:1920:0:0`,
    kanan: `${SAFE.right}:1920:${1080 - SAFE.right}:0`,
  };
  return Object.entries(strips).flatMap(([side, crop]) => {
    const { stderr } = ffmpeg([
      "-i",
      image,
      "-vf",
      `crop=${crop},signalstats,metadata=print`,
      "-f",
      "null",
      "-",
    ]);
    const max = Number(stderr.match(/signalstats\.YMAX=([\d.]+)/)?.[1] ?? 0);
    // Hitam = 16; permukaan kartu tergelap sudah di atas 30.
    return max > 30 ? [side] : [];
  });
};

const renderStills = async (props: ExplainerProps, outDir: string) => {
  const { scenes } = buildPlan(props);
  const settled = scenes.map((p, i) => ({
    name: p.scene.id,
    frame: p.from + p.durationInFrames - (scenes[i + 1]?.transitionIn ?? 0) - 2,
  }));
  const transitions = scenes
    .filter((p) => p.transitionIn > 0)
    .map((p) => ({ name: `transisi-${p.scene.id}`, frame: p.from + Math.round(p.transitionIn / 2) }));
  const shots = [{ name: "frame-0", frame: 0 }, ...settled];

  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(path.join(outDir, "zona"), { recursive: true });

  const serveUrl = await bundleProject();
  const browser = await openBrowser("chrome");
  const still = async (inputProps: ExplainerProps, frame: number, output: string) => {
    const composition = await selectComposition({
      serveUrl,
      id: "Explainer",
      inputProps,
      puppeteerInstance: browser,
    });
    await renderStill({
      composition,
      serveUrl,
      inputProps,
      frame,
      output,
      imageFormat: "png",
      puppeteerInstance: browser,
    });
  };

  const sheet: string[] = [];
  try {
    for (const [i, shot] of shots.entries()) {
      const file = path.join(
        outDir,
        `${String(i).padStart(2, "0")}-${shot.name}-f${shot.frame}.png`,
      );
      await still(props, shot.frame, file);
      sheet.push(file);
    }
    for (const shot of transitions) {
      await still(props, shot.frame, path.join(outDir, `${shot.name}-f${shot.frame}.png`));
    }
    let violations = 0;
    for (const shot of settled) {
      const file = path.join(outDir, "zona", `${shot.name}.png`);
      await still({ ...props, cekZona: true }, shot.frame, file);
      const sides = outsideSafeZone(file);
      if (sides.length) {
        violations++;
        error(`scene "${shot.name}" frame ${shot.frame}: konten melanggar area (${sides.join(", ")})`);
      }
    }
    if (!violations) facts.push(`${settled.length} scene di dalam zona aman dan tidak menabrak caption`);
  } finally {
    await browser.close({ silent: true });
  }

  // Lembar kontak: tiap petak 360px, kira-kira selebar layar HP.
  const columns = 4;
  const filters = sheet.map((_, i) => `[${i}:v]scale=360:640,pad=372:652:6:6:white[v${i}]`);
  const layout = sheet
    .map((_, i) => `${(i % columns) * 372}_${Math.floor(i / columns) * 652}`)
    .join("|");
  ffmpeg([
    ...sheet.flatMap((file) => ["-i", file]),
    "-filter_complex",
    `${filters.join(";")};${sheet.map((_, i) => `[v${i}]`).join("")}xstack=inputs=${sheet.length}:layout=${layout}:fill=white`,
    "-frames:v",
    "1",
    path.join(outDir, "contact-sheet.png"),
  ]);
};

const checkVideo = (file: string, expectedSeconds: number) => {
  const probe = JSON.parse(
    run("ffprobe", ["-v", "error", "-show_streams", "-show_format", "-of", "json", file]).stdout,
  ) as { streams: Record<string, string>[]; format: { duration: string } };
  const video = probe.streams.find((s) => s.codec_type === "video");
  const audio = probe.streams.find((s) => s.codec_type === "audio");
  if (!video) return error("MP4 tidak punya video");

  const color = `${video.pix_fmt}/${video.color_range}/${video.color_space}`;
  if (color !== "yuv420p/tv/bt709") error(`warna ${color}, harusnya yuv420p/tv/bt709`);
  else facts.push(`warna ${color}`);

  const seconds = Number(probe.format.duration);
  if (Math.abs(seconds - expectedSeconds) > 0.5) {
    error(`durasi MP4 ${seconds.toFixed(1)} dtk, storyboard ${expectedSeconds.toFixed(1)} dtk (render ulang)`);
  }

  if (!audio) return error("MP4 tidak punya audio");
  const { stderr } = ffmpeg(["-i", file, "-map", "0:a", "-af", "ebur128=peak=true", "-f", "null", "-"]);
  const summary = stderr.slice(stderr.lastIndexOf("Summary:"));
  const loudness = Number(summary.match(/I:\s*(-?[\d.]+) LUFS/)?.[1]);
  const peak = Number(summary.match(/Peak:\s*(-?[\d.]+) dBFS/)?.[1]);
  if (!(Math.abs(loudness + 14) <= 1.5)) error(`kekerasan ${loudness} LUFS, target -14`);
  else facts.push(`kekerasan ${loudness} LUFS`);
  if (!(peak <= -0.9)) warn(`true peak ${peak} dBTP, sebaiknya ≤ -1`);

  const freeze = ffmpeg(["-i", file, "-map", "0:v", "-vf", "freezedetect=n=-60dB:d=2.5", "-f", "null", "-"]);
  const frozen = [...freeze.stderr.matchAll(/freeze_start: ([\d.]+)/g)];
  for (const match of frozen) warn(`layar diam mulai ${Number(match[1]).toFixed(1)} dtk`);
  if (!frozen.length) facts.push("tidak ada layar diam ≥2,5 dtk");
};

const main = async () => {
  const gallery = hasFlag("galeri");
  const slug = gallery ? "_galeri" : slugFromArgs();
  const props = gallery ? galleryProps : buildProps(slug, readStoryboard(slug));
  const dir = videoDir(slug);
  const outDir = path.join(dir, "out", "qa");
  fs.mkdirSync(path.join(dir, "out"), { recursive: true });

  checkTypes();
  checkFontSizes();
  if (!gallery) findings.push(...checkRules(props));
  await renderStills(props, outDir);

  if (!gallery) {
    const mp4 = [`${slug}.mp4`, `${slug}-baru.mp4`, "draft.mp4"]
      .map((name) => path.join(dir, "out", name))
      .filter((file) => fs.existsSync(file))
      .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0];
    if (mp4) {
      facts.push(`video diperiksa: ${path.basename(mp4)}`);
      checkVideo(mp4, buildPlan(props).durationInFrames / FPS);
    } else {
      warn("belum ada MP4; warna dan audio belum diperiksa");
    }
  }

  const failed = findings.filter((f) => f.level === "error").length;
  const report = [
    `# QA ${slug}`,
    "",
    failed ? `**GAGAL** (${failed} error)` : "**Lolos pemeriksaan otomatis.**",
    "",
    "## Temuan",
    findings.length ? formatFindings(findings) : "Tidak ada.",
    "",
    "## Terukur",
    ...facts.map((f) => `- ${f}`),
    "",
    "## Gambar",
    "- `out/qa/contact-sheet.png` (frame 0 + tiap scene)",
    "- `out/qa/transisi-*.png`",
    "",
  ].join("\n");
  fs.writeFileSync(path.join(dir, "qa.md"), report);
  console.log(report);
  process.exit(failed ? 1 : 0);
};

main().catch((e) => fail(e instanceof Error ? e.stack ?? e.message : String(e)));
