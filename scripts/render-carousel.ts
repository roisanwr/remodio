import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
import { CAROUSELS } from "../src/carousel/content";
import { bundleProject } from "./lib/remotion";

/**
 * Render slide carousel jadi PNG.
 * Pemakaian: npm run carousel -- <C02|semua> [gelap|terang]
 * Hasil: konten/membera/carousel/<slug>/hasil/<mode>/slide-N.png
 * Hanya C02+ (GenericSlide). C01 punya layout sendiri dan sudah dirender manual.
 */
const which = process.argv[2] ?? "semua";
const mode = process.argv[3] ?? "gelap";
const targets = CAROUSELS.filter((c) => which === "semua" || c.id === which);
if (targets.length === 0) throw new Error(`Carousel "${which}" tidak ada. Pilihan: ${CAROUSELS.map((c) => c.id).join(", ")}`);

async function main() {
  const serveUrl = await bundleProject();
  for (const c of targets) {
    const outDir = path.resolve("konten", "membera", "carousel", c.slug, "hasil", mode);
    fs.mkdirSync(outDir, { recursive: true });
    for (let i = 1; i <= c.slides.length; i++) {
      const id = `${c.id}-${mode}-${i}`;
      const composition = await selectComposition({ serveUrl, id });
      const output = path.join(outDir, `slide-${i}.png`);
      await renderStill({ serveUrl, composition, output, imageFormat: "png" });
      console.log(`  ${id} -> ${output}`);
    }
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
