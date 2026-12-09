/**
 * Menyatukan teks naskah (benar ejaannya) dengan waktu dari STT (bisa salah dengar).
 */
import type { Word } from "../../src/explainer/schema";
import { normalizeWord } from "../../src/explainer/timing";

const distance = (a: string, b: string) => {
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    previous = current;
  }
  return previous[b.length];
};

const score = (a: string, b: string) => {
  if (a === b) return 2;
  return 1 - distance(a, b) / Math.max(a.length, b.length, 1) >= 0.6 ? 1 : -1;
};

export const alignWords = (script: string[], heard: Word[], duration: number) => {
  const a = script.map(normalizeWord);
  const b = heard.map((w) => normalizeWord(w.text));
  const table = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? -j : j === 0 ? -i : 0)),
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      table[i][j] = Math.max(
        table[i - 1][j - 1] + score(a[i - 1], b[j - 1]),
        table[i - 1][j] - 1,
        table[i][j - 1] - 1,
      );
    }
  }

  const pairs: (number | null)[] = Array(a.length).fill(null);
  for (let i = a.length, j = b.length; i > 0 && j > 0; ) {
    const s = score(a[i - 1], b[j - 1]);
    if (table[i][j] === table[i - 1][j - 1] + s) {
      if (s > 0) pairs[i - 1] = j - 1;
      i--;
      j--;
    } else if (table[i][j] === table[i - 1][j] - 1) {
      i--;
    } else {
      j--;
    }
  }

  const clamp = (t: number) => Math.min(duration, Math.max(0, t));
  const words: Word[] = script.map((text, i) => {
    const j = pairs[i];
    return j === null
      ? { text, start: -1, end: -1 }
      : { text, start: clamp(heard[j].start), end: clamp(heard[j].end) };
  });

  // Kata tanpa pasangan dibagi rata menurut panjangnya di sela tetangga yang berpasangan.
  for (let i = 0; i < words.length; i++) {
    if (words[i].start >= 0) continue;
    let last = i;
    while (last + 1 < words.length && words[last + 1].start < 0) last++;
    const from = i === 0 ? 0 : words[i - 1].end;
    const to = Math.max(from, last + 1 < words.length ? words[last + 1].start : duration);
    const group = words.slice(i, last + 1);
    const chars = group.reduce((n, w) => n + w.text.length, 0);
    let at = from;
    for (const word of group) {
      word.start = at;
      at += ((to - from) * word.text.length) / chars;
      word.end = at;
    }
    i = last;
  }

  const exact = script.filter((_, i) => pairs[i] !== null && a[i] === b[pairs[i] as number]);
  const notes = script.flatMap((text, i) => {
    const j = pairs[i];
    if (j !== null && a[i] === b[j]) return [];
    return [`"${text}" terdengar ${j === null ? "tidak ada" : `"${heard[j].text}"`}`];
  });

  return { words, match: exact.length / Math.max(1, script.length), notes };
};
