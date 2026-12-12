import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
import { OASEV2_DARK_BACKGROUNDS } from "../src/carousel/oasev2/backgrounds-dark";
import { ffmpeg } from "./lib/common";
import { bundleProject } from "./lib/remotion";

/**
 * Render seluruh template background gelap oasev2 (Oase Pill) — versi preview & polos
 * beserta contact sheet (2x2 / 4xN / 5xN).
 *
 * Pemakaian:
 *   npm run carousel:oasev2:darkbg            -> render preview + polos + contact sheet
 *   npm run carousel:oasev2:darkbg -- preview -> hanya preview
 *   npm run carousel:oasev2:darkbg -- polos   -> hanya polos
 */
const arg = process.argv[2] ?? "semua";
const variants: ("preview" | "polos")[] =
  arg === "preview" ? ["preview"] : arg === "polos" ? ["polos"] : ["preview", "polos"];

const BASE_DIR = path.resolve("konten", "oasev2", "carousel", "_templates-oase-pill");

function buildContactSheet(files: string[], cols: number, outPath: string) {
  const rows = Math.ceil(files.length / cols);
  const args: string[] = [];
  for (const f of files) {
    args.push("-i", f);
  }
  const n = files.length;
  const inputs = Array.from({ length: n }, (_, i) => `[${i}:v]scale=540:675[v${i}]`).join(";");
  const stack = Array.from({ length: n }, (_, i) => `[v${i}]`).join("");
  const filter = `${inputs};${stack}concat=n=${n}:v=1:a=0,tile=${cols}x${rows}:padding=20:margin=28:color=#0B1236[out]`;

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

      console.log(`\nMerender ${OASEV2_DARK_BACKGROUNDS.length} template oasev2 Oase Pill Dark (${variant})...`);
      for (const item of OASEV2_DARK_BACKGROUNDS) {
        const id = `OaseV2-DarkBG-${item.code}-${item.id}-${variant}`;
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

      const total: number = OASEV2_DARK_BACKGROUNDS.length;
      const cols = total <= 4 ? 2 : total === 10 || total === 14 || total === 15 ? 5 : 4;
      buildContactSheet(rendered, cols, path.join(BASE_DIR, `katalog-${variant}.png`));

      // Contact sheet 2x2 khusus 4 template terbaru (09..12) untuk review cepat
      const latest4 = rendered.slice(-4);
      if (rendered.length >= 12 && latest4.length === 4) {
        buildContactSheet(latest4, 2, path.join(BASE_DIR, `katalog-terbaru-${variant}.png`));
      }
    }
  } finally {
    await browser.close({ silent: true });
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
