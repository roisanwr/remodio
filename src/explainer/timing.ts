/**
 * Perhitungan waktu murni (tanpa React) supaya dipakai composition dan skrip QA.
 */
import type { ExplainerProps, Scene, Word } from "./schema";

export const FPS = 30;
export const TRANSITION = 12;
const TAIL = 4;
const END_HOLD = 30;
const MIN_SCENE = 45;
/** Perkiraan tempo narasi bila audio belum dibuat. */
export const WORDS_PER_SECOND = 2.8;

export const splitWords = (text: string) => text.split(/\s+/).filter(Boolean);

export const normalizeWord = (word: string) =>
  word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

export const captionText = (scene: Scene) => scene.tulis ?? scene.ucap;

export const itemCount = (scene: Scene): number => {
  switch (scene.visual) {
    case "analogi":
    case "banding":
      return 2;
    case "alur":
      return scene.data.node.length;
    case "daftar":
    case "rangkuman":
      return scene.data.butir.length;
    case "garis-waktu":
      return scene.data.titik.length;
    case "potongan":
      return scene.data.baris.length;
    default:
      return 1;
  }
};

export const estimateWords = (text: string): { words: Word[]; duration: number } => {
  const tokens = splitWords(text);
  const duration = Math.max(1.2, tokens.length / WORDS_PER_SECOND);
  const totalChars = tokens.reduce((n, t) => n + t.length + 1, 0);
  let at = 0;
  const words = tokens.map((token) => {
    const length = (duration * (token.length + 1)) / totalChars;
    const word = { text: token, start: at, end: at + length };
    at += length;
    return word;
  });
  return { words, duration };
};

export type ScenePlan = {
  scene: Scene;
  /** Frame global awal scene. */
  from: number;
  durationInFrames: number;
  /** Panjang transisi masuk. */
  transitionIn: number;
  /** Jeda lokal sebelum suara mulai. */
  lead: number;
  voiceFrames: number;
  audioSrc: string | null;
  /** Detik relatif terhadap awal suara. */
  words: Word[];
  /** Frame lokal kemunculan tiap butir. */
  cueFrames: number[];
};

const cueFramesFor = (
  scene: Scene,
  words: Word[],
  lead: number,
  voiceFrames: number,
): number[] => {
  const count = itemCount(scene);
  let searchFrom = 0;
  let previous = 0;
  return Array.from({ length: count }, (_, i) => {
    const fallback = lead + 2 + Math.round((i * voiceFrames * 0.8) / count);
    const cue = scene.cue[i] ? normalizeWord(scene.cue[i]) : "";
    let frame = fallback;
    if (cue) {
      const found = words.findIndex(
        (w, index) => index >= searchFrom && normalizeWord(w.text) === cue,
      );
      if (found >= 0) {
        searchFrom = found + 1;
        frame = lead + Math.round(words[found].start * FPS);
      }
    }
    previous = Math.max(previous, frame);
    return previous;
  });
};

export const buildPlan = (props: Pick<ExplainerProps, "scenes" | "suara">) => {
  const { scenes, suara } = props;
  const transitionOf = (index: number) =>
    index === 0 || index >= scenes.length || scenes[index].transisi === "cut"
      ? 0
      : TRANSITION;

  let from = 0;
  const plan: ScenePlan[] = scenes.map((scene, i) => {
    const voice = suara?.[scene.id];
    const { words, duration } = voice ?? estimateWords(captionText(scene));
    const transitionIn = transitionOf(i);
    const transitionOut = transitionOf(i + 1);
    const lead = Math.round(transitionIn / 2);
    const voiceFrames = Math.ceil(duration * FPS);
    const tail = i === scenes.length - 1 ? END_HOLD : TAIL;
    const durationInFrames = Math.max(
      MIN_SCENE,
      lead + voiceFrames + tail + transitionOut,
    );
    const entry: ScenePlan = {
      scene,
      from,
      durationInFrames,
      transitionIn,
      lead,
      voiceFrames,
      audioSrc: voice?.src ?? null,
      words,
      cueFrames: cueFramesFor(scene, words, lead, voiceFrames),
    };
    from += durationInFrames - transitionOut;
    return entry;
  });

  const last = plan[plan.length - 1];
  return { scenes: plan, durationInFrames: last.from + last.durationInFrames };
};

export type CaptionPage = {
  from: number;
  to: number;
  words: { text: string; from: number; to: number }[];
};

/** Caption dipotong per scene: maksimal 4 kata / 22 huruf, putus di tanda baca. */
export const captionPages = (plan: ScenePlan[]): CaptionPage[] => {
  const pages: CaptionPage[] = [];
  for (const entry of plan) {
    const voiceStart = entry.from + entry.lead;
    let current: CaptionPage["words"] = [];
    const flush = () => {
      if (current.length === 0) return;
      pages.push({
        from: current[0].from,
        to: current[current.length - 1].to,
        words: current,
      });
      current = [];
    };
    for (const word of entry.words) {
      const chars = current.reduce((n, w) => n + w.text.length + 1, word.text.length);
      if (current.length >= 4 || (current.length > 0 && chars > 22)) flush();
      current.push({
        text: word.text,
        from: voiceStart + Math.round(word.start * FPS),
        to: voiceStart + Math.round(word.end * FPS),
      });
      if (/[.!?,:;]$/.test(word.text)) flush();
    }
    flush();
  }
  // Halaman bertahan sampai halaman berikutnya bila jedanya pendek.
  return pages.map((page, i) => {
    const next = pages[i + 1];
    const to = next && next.from - page.to < 12 ? next.from : page.to + 6;
    return { ...page, to };
  });
};
