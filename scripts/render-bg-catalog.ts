import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
import { DARK_BACKGROUNDS } from "../src/carousel/backgrounds";
import { ffmpeg } from "./lib/common";
import { bundleProject } from "./lib/remotion";

/**
 * Render seluruh template background dark Membera (versi preview & polos)
 * beserta contact sheet penuh (4xN) dan contact sheet khusus koleksi Photo & 3D Studio (4x4).
 *
 * Pemakaian:
 *   npm run carousel:bg            -> render preview + polos + semua contact sheet
 *   npm run carousel:bg -- preview -> hanya preview
 *   npm run carousel:bg -- polos   -> hanya polos
 */
const arg = process.argv[2] ?? "semua";
const variants: ("preview" | "polos")[] =
  arg === "preview" ? ["preview"] : arg === "polos" ? ["polos"] : ["preview", "polos"];

const BASE_DIR = path.resolve("konten", "membera", "carousel", "_templates-dark");

function buildContactSheet(files: string[], cols: number, outPath: string) {
  const rows = Math.ceil(files.length / cols);
  const args: string[] = [];
  for (const f of files) {
    args.push("-i", f);
  }
  const n = files.length;
  const inputs = Array.from({ length: n }, (_, i) => `[${i}:v]scale=432:540[v${i}]`).join(";");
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
      const photoRendered: string[] = [];

      console.log(`\nMerender ${DARK_BACKGROUNDS.length} template (${variant})...`);
      for (const item of DARK_BACKGROUNDS) {
        const id = `BG-${item.code}-${item.id}-${variant}`;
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
        if (Number(item.code) >= 21) {
          photoRendered.push(output);
        }
        console.log(`  ${item.code} ${item.id} (${variant})`);
      }

      // Master contact sheet (semua 36 template = 4x9)
      buildContactSheet(rendered, 4, path.join(BASE_DIR, `katalog-${variant}.png`));

      // Dedicated contact sheet khusus koleksi Photo & 3D Dark Studio (21..36 = 16 template = 4x4)
      if (photoRendered.length > 0) {
        buildContactSheet(photoRendered, 4, path.join(BASE_DIR, `katalog-photo-${variant}.png`));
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
