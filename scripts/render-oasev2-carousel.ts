import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
import { OASEV2_CAROUSELS } from "../src/carousel/oasev2/content";
import { ffmpeg } from "./lib/common";
import { bundleProject } from "./lib/remotion";

/**
 * Render carousel oasev2 (Sky Juz Light) -> slide-1.png .. slide-N.png + preview contact sheet.
 *
 * Pemakaian:
 *   npm run carousel:oasev2           -> render semua carousel oasev2
 *   npm run carousel:oasev2 -- O01    -> render carousel ID O01
 */
const targetId = process.argv[2];
const targets = targetId
  ? OASEV2_CAROUSELS.filter((c) => c.id.toLowerCase() === targetId.toLowerCase())
  : OASEV2_CAROUSELS;

if (targets.length === 0) {
  console.error(`Carousel oasev2 tidak dikenal: ${targetId}`);
  console.error(`Tersedia: ${OASEV2_CAROUSELS.map((c) => c.id).join(", ")}`);
  process.exit(1);
}

function buildContactSheet(files: string[], cols: number, outPath: string) {
  const rows = Math.ceil(files.length / cols);
  const args: string[] = [];
  for (const f of files) {
    args.push("-i", f);
  }
  const n = files.length;
  const inputs = Array.from({ length: n }, (_, i) => `[${i}:v]scale=540:675[v${i}]`).join(";");
  const stack = Array.from({ length: n }, (_, i) => `[v${i}]`).join("");
  const filter = `${inputs};${stack}concat=n=${n}:v=1:a=0,tile=${cols}x${rows}:padding=20:margin=28:color=#D4E6F6[out]`;

  ffmpeg([...args, "-filter_complex", filter, "-map", "[out]", "-frames:v", "1", outPath]);
  console.log(`  Contact sheet (${cols}x${rows}) -> ${outPath}`);
}

async function main() {
  const serveUrl = await bundleProject();
  const browser = await openBrowser("chrome");

  try {
    for (const carousel of targets) {
      const baseDir = path.resolve("konten", "oasev2", "carousel", carousel.slug);
      const outDir = path.join(baseDir, "hasil", "sky-juz");
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(baseDir, "caption.md"), `${carousel.caption}\n`, "utf8");

      const rendered: string[] = [];
      console.log(`\nMerender oasev2 ${carousel.id} (${carousel.slug}) — ${carousel.slides.length} slide...`);

      for (let i = 1; i <= carousel.slides.length; i++) {
        const id = `OaseV2-${carousel.id}-sky-juz-${i}`;
        const composition = await selectComposition({
          serveUrl,
          id,
          puppeteerInstance: browser,
        });
        const output = path.join(outDir, `slide-${i}.png`);
        await renderStill({
          serveUrl,
          composition,
          output,
          imageFormat: "png",
          puppeteerInstance: browser,
        });
        rendered.push(output);
        console.log(`  slide-${i}.png (${carousel.slides[i - 1].bg})`);
      }

      const cols = carousel.slides.length <= 4 ? 2 : 4;
      buildContactSheet(rendered, cols, path.join(outDir, `preview-${carousel.slides.length}-slide.png`));
    }
  } finally {
    await browser.close({ silent: true });
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
