import fs from "node:fs";
import path from "node:path";
import { defaultMemberaPromoProps } from "../src/schemas/memberaPromo";

/**
 * Automated VoiceStudio (OmniVoice) TTS pipeline for Membera Promo.
 * Generates lossless WAV per scene and measures exact duration from WAV headers,
 * then writes public/brands/membera/audio/*.wav and src/brands/membera-promo-audio.json.
 *
 * Usage:
 *   1. Copy .env.example -> .env and fill VOICESTUDIO_API_KEY
 *   2. Run: npm run tts:membera
 */

function loadLocalEnv() {
  const envPath = path.resolve(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    const val = line.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, "");
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

/** Parse exact duration in seconds from a PCM WAV buffer */
function getWavDurationSeconds(buf: Buffer): number | null {
  if (buf.length < 44 || buf.toString("ascii", 0, 4) !== "RIFF") return null;
  let offset = 12;
  let byteRate = 0;
  let dataSize = 0;
  while (offset + 8 <= buf.length) {
    const chunkId = buf.toString("ascii", offset, offset + 4);
    const chunkSize = buf.readUInt32LE(offset + 4);
    if (chunkId === "fmt " && offset + 20 <= buf.length) {
      byteRate = buf.readUInt32LE(offset + 16);
    } else if (chunkId === "data") {
      dataSize = chunkSize;
      break;
    }
    offset += 8 + chunkSize + (chunkSize % 2);
  }
  if (byteRate > 0 && dataSize > 0) {
    return Number((dataSize / byteRate).toFixed(2));
  }
  return null;
}

async function main() {
  loadLocalEnv();

  const baseUrl = (process.env.VOICESTUDIO_BASE_URL ?? "http://192.168.1.17:3900").replace(/\/$/, "");
  const apiKey = process.env.VOICESTUDIO_API_KEY;
  const model = process.env.VOICESTUDIO_MODEL ?? "omnivoice";
  const voice = process.env.VOICESTUDIO_VOICE ?? "default";
  const instruct =
    process.env.VOICESTUDIO_INSTRUCT ?? "male, young adult, moderate pitch";
  const speed = Number(process.env.VOICESTUDIO_SPEED ?? "1.05");
  const numStep = Number(process.env.VOICESTUDIO_NUM_STEP ?? "32");

  if (!apiKey || apiKey === "isi_api_key_voicestudio_kamu_disini") {
    console.error("[TTS] Missing VOICESTUDIO_API_KEY in .env");
    console.error("      Copy .env.example -> .env and set VOICESTUDIO_API_KEY first.");
    process.exit(1);
  }

  const outDir = path.resolve(process.cwd(), "public", "brands", "membera", "audio");
  fs.mkdirSync(outDir, { recursive: true });

  const sceneEntries = [
    { key: "hook", file: "scene-1-hook.wav", text: defaultMemberaPromoProps.scenes.hook.voiceoverText },
    { key: "flip99k", file: "scene-2-flip99k.wav", text: defaultMemberaPromoProps.scenes.flip99k.voiceoverText },
    { key: "starterPack", file: "scene-3-starter.wav", text: defaultMemberaPromoProps.scenes.starterPack.voiceoverText },
    { key: "scaleUp", file: "scene-4-scaleup.wav", text: defaultMemberaPromoProps.scenes.scaleUp.voiceoverText },
    { key: "closing", file: "scene-5-closing.wav", text: defaultMemberaPromoProps.scenes.closing.voiceoverText },
  ] as const;

  const manifest: Record<string, { audioSrc: string; audioDurationSec: number; recommendedSceneSec: number }> = {};

  console.log(`[TTS] Connecting to VoiceStudio at ${baseUrl} (model=${model}, voice=${voice})`);

  for (let i = 0; i < sceneEntries.length; i++) {
    const item = sceneEntries[i];
    console.log(`  -> [${i + 1}/${sceneEntries.length}] Generating ${item.file} ...`);

    const payload: Record<string, unknown> = {
      model,
      input: item.text,
      voice,
      language: "id",
      response_format: "wav",
      speed,
      stream_format: "audio",
      num_step: numStep,
      seed: 42 + i,
    };

    if (voice === "default" && instruct) {
      payload.instruct = instruct;
    }

    const res = await fetch(`${baseUrl}/v1/audio/speech`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`VoiceStudio HTTP ${res.status} on ${item.key}: ${errText}`);
    }

    const buf = Buffer.from(await res.arrayBuffer());
    const outPath = path.join(outDir, item.file);
    fs.writeFileSync(outPath, buf);

    const exactSec = getWavDurationSeconds(buf) ?? 5;
    // Add 0.7s breathing room so slide transition never cuts off the final word
    const recommendedSec = Number((exactSec + 0.7).toFixed(2));
    manifest[item.key] = {
      audioSrc: `brands/membera/audio/${item.file}`,
      audioDurationSec: exactSec,
      recommendedSceneSec: recommendedSec,
    };

    console.log(`     Saved (${(buf.length / 1024).toFixed(1)} KB, ${exactSec}s -> scene ${recommendedSec}s)`);
  }

  const manifestPath = path.resolve(process.cwd(), "src", "brands", "membera-promo-audio.json");
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  console.log(`[TTS] Done! Audio manifest saved to ${manifestPath}`);
}

main().catch((err) => {
  console.error("[TTS] Failed:", err);
  process.exit(1);
});
