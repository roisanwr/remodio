import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
import { MOCKUP_PRESETS } from "../src/carousel/mockups";
import { ffmpeg } from "./lib/common";
import { bundleProject } from "./lib/remotion";

/**
 * Render seluruh 36 preset mockup device Membera (HP, Tablet, Laptop, Hand-Held, Combo)
 * versi preview (di atas background dark Membera) & versi transparan (alpha PNG siap tumpuk).
 *
 * Pemakaian:
 *   npm run carousel:mockup              -> render preview + transparan + contact sheets
 *   npm run carousel:mockup -- preview   -> hanya preview
 *   npm run carousel:mockup -- transparan -> hanya transparan
 */
const arg = process.argv[2] ?? "semua";
const variants: ("preview" | "transparan")[] =
  arg === "preview" ? ["preview"] : arg === "transparan" ? ["transparan"] : ["preview", "transparan"];

const BASE_DIR = path.resolve("konten", "_shared", "mockups");

function buildContactSheet(files: string[], cols: number, outPath: string, compositeDark: boolean) {
  const rows = Math.ceil(files.length / cols);
  const args: string[] = [];
  for (const f of files) {
    args.push("-i", f);
  }
  const n = files.length;
  const inputs = Array.from({ length: n }, (_, i) =>
    compositeDark
      ? `color=c=#06201E:s=432x540:d=1[bg${i}];[${i}:v]scale=432:540[fg${i}];[bg${i}][fg${i}]overlay=shortest=1[v${i}]`
      : `[${i}:v]scale=432:540[v${i}]`,
  ).join(";");
  const stack = Array.from({ length: n }, (_, i) => `[v${i}]`).join("");
  const filter = `${inputs};${stack}concat=n=${n}:v=1:a=0,tile=${cols}x${rows}:padding=16:margin=24:color=#031211[out]`;

  ffmpeg([...args, "-filter_complex", filter, "-map", "[out]", "-frames:v", "1", outPath]);
  console.log(`  Contact sheet (${cols}x${rows}) -> ${outPath}`);
}

async function main() {
  const serveUrl = await bundleProject();
  const browser = await openBrowser("chrome");

  try {
    for (const variant of variants) {
      const outDir = path.join(BASE_DIR, variant);
      fs.mkdirSync(outDir, { recursive: true });
      const rendered: string[] = [];

      console.log(`\nMerender ${MOCKUP_PRESETS.length} preset mockup (${variant})...`);
      for (const item of MOCKUP_PRESETS) {
        const id = `MK-${item.code}-${item.id}-${variant}`;
        const composition = await selectComposition({
          serveUrl,
          id,
          puppeteerInstance: browser,
        });
        const output = path.join(outDir, `${item.code}-${item.id}.png`);
        await renderStill({
          serveUrl,
          composition,
          output,
          imageFormat: "png",
          puppeteerInstance: browser,
        });
        rendered.push(output);
        console.log(`  ${item.code} ${item.id} (${variant})`);
      }

      const sheetName = variant === "transparan" ? "katalog-polos.png" : "katalog-preview.png";
      buildContactSheet(rendered, 4, path.join(BASE_DIR, sheetName), variant === "transparan");
    }
  } finally {
    await browser.close({ silent: true });
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
