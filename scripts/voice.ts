/**
 * npm run voice -- <slug> [--force]
 * TTS per scene → rapikan audio → STT balik → waktu per kata.
 * Hasil: public/videos/<slug>/*.wav, videos/<slug>/{voice.json,captions.json,voice-report.md}
 */
import fs from "node:fs";
import path from "node:path";
import type { Scene, Word } from "../src/explainer/schema";
import { buildPlan, captionPages, captionText, FPS, splitWords } from "../src/explainer/timing";
import { alignWords } from "./lib/align";
import {
  buildProps,
  durationOf,
  fail,
  ffmpeg,
  hasFlag,
  readStoryboard,
  readVoice,
  ROOT,
  slugFromArgs,
  staleScenes,
  videoDir,
  voiceHash,
  type VoiceEntry,
} from "./lib/common";

if (fs.existsSync(path.join(ROOT, ".env"))) process.loadEnvFile(path.join(ROOT, ".env"));

const env = process.env;
const baseUrl = (env.VOICESTUDIO_BASE_URL ?? "http://192.168.1.17:3900").replace(/\/$/, "");
const apiKey = env.VOICESTUDIO_API_KEY || fail("VOICESTUDIO_API_KEY belum diisi di .env");

const call = async (url: string, init: RequestInit) => {
  const res = await fetch(`${baseUrl}${url}`, {
    ...init,
    headers: { ...init.headers, Authorization: `Bearer ${apiKey}` },
    signal: AbortSignal.timeout(300_000),
  });
  if (!res.ok) throw new Error(`VoiceStudio ${url} HTTP ${res.status}: ${await res.text()}`);
  return res;
};

const main = async () => {
  const slug = slugFromArgs();
  const storyboard = readStoryboard(slug);
  const settings = storyboard.suaraTts;
  const voiceName = settings.voice ?? env.VOICESTUDIO_VOICE ?? "default";
  // Instruct gabungan seperti "male, young adult, moderate pitch" sering menghasilkan hening
  // atau ucapan ngawur di OmniVoice (diuji 2026-12-08). Profil suara tidak memakai instruct.
  const instruct = voiceName === "default" ? settings.instruct : "";

  const audioDir = path.join(ROOT, "public", "videos", slug);
  fs.mkdirSync(audioDir, { recursive: true });

  const todo = hasFlag("force") ? storyboard.scenes : staleScenes(slug, storyboard);
  const voice = readVoice(slug);
  console.log(`${todo.length} dari ${storyboard.scenes.length} scene perlu dibuat suaranya.`);

  /** Satu kali TTS + STT untuk satu scene dengan seed tertentu. */
  const generate = async (scene: Scene, seed: number): Promise<VoiceEntry> => {
    const speech = await call("/v1/audio/speech", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: env.VOICESTUDIO_MODEL ?? "omnivoice",
        input: scene.ucap,
        voice: voiceName,
        language: "id",
        response_format: "wav",
        stream_format: "audio",
        speed: settings.speed ?? Number(env.VOICESTUDIO_SPEED ?? "1.05"),
        num_step: Number(env.VOICESTUDIO_NUM_STEP ?? "32"),
        seed,
        ...(instruct ? { instruct } : {}),
      }),
    });

    const raw = path.join(audioDir, `${scene.id}.raw.wav`);
    const out = path.join(audioDir, `${scene.id}.wav`);
    fs.writeFileSync(raw, Buffer.from(await speech.arrayBuffer()));
    // Pangkas hening di ujung (jeda diatur composition), lalu samakan kekerasan antar scene.
    const trim = "silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.04";
    ffmpeg([
      "-i",
      raw,
      "-af",
      `${trim},areverse,${trim},areverse,loudnorm=I=-16:TP=-2:LRA=11`,
      "-ar",
      "48000",
      "-ac",
      "1",
      out,
    ]);
    fs.rmSync(raw);
    const duration = durationOf(out);

    const form = new FormData();
    form.append("file", new Blob([fs.readFileSync(out)], { type: "audio/wav" }), "scene.wav");
    form.append("model", "whisper-1");
    form.append("language", "id");
    form.append("response_format", "verbose_json");
    form.append("timestamp_granularities[]", "word");
    const heard = (await (
      await call("/v1/audio/transcriptions", { method: "POST", body: form })
    ).json()) as { words?: { word: string; start: number; end: number }[] };
    const sttWords: Word[] = (heard.words ?? []).map((w) => ({
      text: w.word.trim(),
      start: w.start,
      end: w.end,
    }));
    return {
      hash: voiceHash(storyboard, scene),
      seed,
      src: `videos/${slug}/${scene.id}.wav`,
      duration,
      ...alignWords(splitWords(captionText(scene)), sttWords, duration),
    };
  };

  // Seed menentukan karakter suara, jadi satu video harus memakai satu seed.
  // Sebagian seed menghasilkan ucapan tak terbaca; kalau begitu seluruh video diulang.
  const previous = storyboard.scenes.find((s) => !todo.includes(s));
  const reuse = previous ? voice[previous.id].seed : undefined;
  const seeds = [...new Set([reuse ?? settings.seed, settings.seed, 7, 11, 23, 101])];
  let done = todo.length === 0;
  for (const seed of seeds) {
    if (done) break;
    const list = seed === reuse ? todo : storyboard.scenes;
    const made: Record<string, VoiceEntry> = {};
    console.log(`Seed ${seed}:`);
    done = true;
    for (const scene of list) {
      process.stdout.write(`  ${scene.id} ... `);
      const entry = await generate(scene, seed);
      console.log(`${entry.duration.toFixed(2)} dtk, cocok ${Math.round(entry.match * 100)}%`);
      if (entry.match < 0.6) {
        console.log(`  ucapan tidak terbaca, coba seed lain`);
        done = false;
        break;
      }
      made[scene.id] = entry;
    }
    if (done) {
      Object.assign(voice, made);
      fs.writeFileSync(path.join(videoDir(slug), "voice.json"), JSON.stringify(voice, null, 2));
    }
  }
  if (!done) {
    throw new Error(
      "Tidak ada seed yang menghasilkan ucapan jelas untuk semua scene. Ubah kalimat yang gagal (lebih pendek, tanpa istilah asing) lalu ulangi.",
    );
  }

  const props = buildProps(slug, storyboard);
  const plan = buildPlan(props);
  const captions = captionPages(plan.scenes).map((page) => ({
    text: page.words.map((w) => w.text).join(" "),
    startMs: Math.round((page.from / FPS) * 1000),
    endMs: Math.round((page.to / FPS) * 1000),
  }));
  fs.writeFileSync(path.join(videoDir(slug), "captions.json"), JSON.stringify(captions, null, 2));

  const report = storyboard.scenes
    .map((scene) => {
      const entry = voice[scene.id];
      return [
        `## ${scene.id} — cocok ${Math.round(entry.match * 100)}%`,
        `\`public/${entry.src}\``,
        ...entry.notes.map((note) => `- ${note}`),
      ].join("\n");
    })
    .join("\n\n");
  fs.writeFileSync(
    path.join(videoDir(slug), "voice-report.md"),
    `# Cek ucapan\n\nSTT bisa salah dengar, jadi dengarkan sendiri bagian yang ditandai.\n\n${report}\n`,
  );

  const suspicious = storyboard.scenes.filter((s) => voice[s.id].match < 0.9).map((s) => s.id);
  console.log(`Durasi video: ${(plan.durationInFrames / FPS).toFixed(1)} dtk`);
  console.log(
    suspicious.length
      ? `Dengarkan: ${suspicious.join(", ")} (lihat videos/${slug}/voice-report.md)`
      : "Semua scene cocok ≥90%.",
  );
};

main().catch((error) => fail(error instanceof Error ? error.message : String(error)));
