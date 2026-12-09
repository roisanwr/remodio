/** Aturan naskah dan storyboard yang bisa diperiksa mesin. */
import type { ExplainerProps } from "../../src/explainer/schema";
import {
  buildPlan,
  captionText,
  FPS,
  itemCount,
  normalizeWord,
  splitWords,
} from "../../src/explainer/timing";

export type Finding = { level: "error" | "warn"; message: string };

export const checkRules = (props: ExplainerProps): Finding[] => {
  const findings: Finding[] = [];
  const error = (message: string) => findings.push({ level: "error", message });
  const warn = (message: string) => findings.push({ level: "warn", message });
  const { scenes } = props;
  const { scenes: plan, durationInFrames } = buildPlan(props);

  const ids = new Set<string>();
  scenes.forEach((scene, i) => {
    const at = `scene "${scene.id}"`;
    if (ids.has(scene.id)) error(`${at}: id dipakai dua kali`);
    ids.add(scene.id);

    if (splitWords(scene.layar).length > 7) error(`${at}: teks layar lebih dari 7 kata`);
    if (i > 0 && scenes[i - 1].visual === scene.visual) {
      error(`${at}: jenis visual "${scene.visual}" berurutan`);
    }
    if (scene.cue.length > itemCount(scene)) {
      error(`${at}: ${scene.cue.length} cue untuk ${itemCount(scene)} butir`);
    }
    const spoken = splitWords(captionText(scene)).map(normalizeWord);
    let from = 0;
    for (const cue of scene.cue) {
      const found = spoken.indexOf(normalizeWord(cue), from);
      if (found < 0) error(`${at}: cue "${cue}" tidak ada (atau urutannya salah) di narasi`);
      else from = found + 1;
    }
    const odd = scene.ucap.match(/[0-9&%$@#/+=]|\b[A-Z]{2,}\b/g);
    if (odd) warn(`${at}: eja untuk TTS: ${[...new Set(odd)].join(" ")}`);
  });

  if (scenes[0].visual !== "hook-teks") warn("scene pertama bukan hook-teks");
  if (scenes[scenes.length - 1].visual !== "cta") warn("scene terakhir bukan cta");

  const seconds = durationInFrames / FPS;
  if (seconds < 45 || seconds > 90) {
    warn(`durasi ${seconds.toFixed(1)} dtk di luar target 45–90 dtk`);
  }
  if (plan[0].durationInFrames / FPS > 5) warn("hook lebih dari 5 dtk");

  // Perubahan visual = awal scene atau kemunculan butir.
  const events = [
    ...new Set(plan.flatMap((p) => [p.from, ...p.cueFrames.map((c) => p.from + c)])),
  ].sort((a, b) => a - b);
  events.push(durationInFrames);
  for (let i = 1; i < events.length; i++) {
    const gap = (events[i] - events[i - 1]) / FPS;
    if (gap > 4.5) {
      warn(`${gap.toFixed(1)} dtk tanpa perubahan visual mulai frame ${events[i - 1]}`);
    }
  }

  return findings;
};

export const formatFindings = (findings: Finding[]) =>
  findings.map((f) => `- ${f.level === "error" ? "❌" : "⚠️"} ${f.message}`).join("\n");
