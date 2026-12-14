/**
 * npm run skills:sync
 * Sumber skill produksi ada di .claude/skills; salinan untuk Antigravity di .agents/skills.
 */
import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./lib/common";

for (const name of [
  "video-naskah",
  "video-storyboard",
  "video-produksi",
  "video-review",
  "oase-carousel",
  "blender-diorama-reel",
  "voicestudio",
  "quran-audio-clip",
]) {
  fs.cpSync(path.join(ROOT, ".claude", "skills", name), path.join(ROOT, ".agents", "skills", name), {
    recursive: true,
  });
  console.log(`disalin: ${name}`);
}
