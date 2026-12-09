/**
 * npm run sfx — membuat "impact" dengan ffmpeg. SFX lain di public/sfx berasal dari
 * remotion.media (CC0), lihat sfx-catalog.json.
 */
import path from "node:path";
import { ffmpeg, ROOT } from "./lib/common";

ffmpeg([
  "-f",
  "lavfi",
  "-i",
  "aevalsrc='0.9*sin(2*PI*(95-70*t)*t)*exp(-7*t)':d=0.6",
  "-af",
  "afade=t=in:d=0.005,afade=t=out:st=0.4:d=0.2",
  "-ar",
  "48000",
  "-ac",
  "1",
  path.join(ROOT, "public", "sfx", "impact.wav"),
]);
console.log("SFX dibuat: impact");
