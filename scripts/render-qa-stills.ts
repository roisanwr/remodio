import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

/**
 * Renders keyframe stills for multimodal Visual QA before full MP4 rendering.
 * Usage:
 *   npm run qa:stills -- EngineStarter-16x9 30,115,210
 */
const compositionId = process.argv[2] ?? "EngineStarter-16x9";
const framesArg = process.argv[3] ?? "35,120,210";
const frames = framesArg
  .split(",")
  .map((f) => Number(f.trim()))
  .filter((n) => Number.isFinite(n) && n >= 0);

const outDir = path.resolve(process.cwd(), ".qa", compositionId);
fs.mkdirSync(outDir, { recursive: true });

console.log(`[Visual QA] Capturing ${frames.length} stills for "${compositionId}" -> ${outDir}`);

for (const frame of frames) {
  const outFile = path.join(outDir, `frame-${String(frame).padStart(4, "0")}.png`);
  console.log(`  -> Rendering frame ${frame} ...`);
  execFileSync(
    process.platform === "win32" ? "npx.cmd" : "npx",
    ["remotion", "still", compositionId, outFile, `--frame=${frame}`, "--timeout=60000"],
    { stdio: "inherit", shell: process.platform === "win32" }
  );
}

console.log(`[Visual QA] Done. Inspect PNG files in: ${outDir}`);
