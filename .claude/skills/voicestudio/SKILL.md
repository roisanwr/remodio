---
name: voicestudio
description: >-
  Use this skill when the user asks to generate speech, clone voices, apply
  emotions, transcribe or extract text/subtitles from audio or video, diarize
  speakers, inspect profiles or engines, stitch multi-scene audio, or manage
  TTS/ASR engines on the VoiceStudio (OmniVoice Studio GPU) server — either
  locally on ubuntu-ai or remotely over LAN/Tailscale at port 3900.
---

# VoiceStudio (Local & Remote LAN/Tailscale)

**VoiceStudio** (`omnivoice-studio-gpu`, NVIDIA GeForce RTX 5060 Ti 15.5 GB VRAM) runs on `ubuntu-ai` at port `3900`:
- **Remote / LAN (default in Remodio):** `http://192.168.1.17:3900` (or `VOICESTUDIO_BASE_URL` over LAN / Tailscale)
- **Localhost (on `ubuntu-ai`):** `http://127.0.0.1:3900`

## Connection & Authentication

Resolve the base URL and API key safely across local and remote environments — **never hardcode or print the raw key in replies**:

1. **Base URL**:
   - Check `VOICESTUDIO_BASE_URL` (from `.env` or environment), otherwise default to `http://192.168.1.17:3900` (use `http://127.0.0.1:3900` if running directly on `ubuntu-ai` and LAN IP is unreachable).
2. **API Key** (`Authorization: Bearer <key>`):
   - Check `VOICESTUDIO_API_KEY` (used by Remodio `.env` / `scripts/voice.ts`)
   - Otherwise check `OMNIVOICE_API_KEY` (shell env or Windows User env)
   - If running directly on `ubuntu-ai`, fallback to reading `OMNIVOICE_API_KEY` from `/home/rois/projects/voicestudio/deploy/.env`

```python
import os
from pathlib import Path

def get_voicestudio_config() -> tuple[str, str]:
    base_url = os.environ.get("VOICESTUDIO_BASE_URL", "http://192.168.1.17:3900").rstrip("/")
    key = os.environ.get("VOICESTUDIO_API_KEY") or os.environ.get("OMNIVOICE_API_KEY")
    if not key:
        for env_path in (Path(".env"), Path("/home/rois/projects/voicestudio/deploy/.env")):
            if env_path.exists():
                for line in env_path.read_text().splitlines():
                    if line.startswith(("VOICESTUDIO_API_KEY=", "OMNIVOICE_API_KEY=")):
                        val = line.split("=", 1)[1].strip().strip('"').strip("'")
                        if val:
                            key = val
                            break
            if key:
                break
    if not key:
        raise RuntimeError("VOICESTUDIO_API_KEY / OMNIVOICE_API_KEY not found")
    return base_url, key
```

Quick connectivity check:
- `GET <base_url>/health` (no auth required)
- `GET <base_url>/engines/tts` & `GET <base_url>/system/asr-backends` (auth required)

---

## Installed TTS Engines & Selection Guide

Check live availability anytime via `GET <base_url>/engines/tts`.

| Engine ID | Best For | Languages | Sample Rate | Emotion Control | Reference Audio Limit | License |
|---|---|---|---|---|---|---|
| `voxcpm2` | **#1 Indonesian + emotion + studio quality** | 30 langs (**incl. Indonesian**) | **48 kHz** | `instruct` or leading `(direction)` | Auto-caps to first 30s (`head`) | Apache-2.0 |
| `cosyvoice` | **#1 English/Asian/EU + `[breath]` & `[laughter]`** | 9 langs + 18 dialects (**NO Indonesian**) | 24 kHz | `instruct` + `[breath]`, `[laughter]`, `<strong>` | **Hard limit <= 30s** (errors if >30s!) | Apache-2.0 |
| `omnivoice` | **646 langs (regional/rare), `whisper`, fastest** | 646 langs (incl. Indonesian) | 24 kHz | None (`caps: none`); mirrors reference delivery | Auto-picks 15s (`best_window`) | CC-BY-NC |
| `kittentts` | Lightweight CPU realtime presets | English only | 24 kHz | None | No cloning (8 presets) | MIT |

> **Important rules:**
> - **Pinned Speaker Rule (`voxcpm2` Multi-Clip Consistency — WAJIB!):**
>   1. Calling `voxcpm2` with `instruct` alone (without `ref_audio` or `profile_id`) samples a slightly different speaker timbre on every call. For any multi-scene/multi-clip video, **always pin 1 clean 8–15s reference WAV (`ref_audio`)** (or saved `profile_id`) across every clip so the narrator voice stays 100% uniform.
>   2. **ALWAYS pass exact `ref_text`** alongside `ref_audio`! Passing `ref_audio` to `voxcpm2` *without* `ref_text` causes a phantom prefix syllable artifact (`0.2–0.4s`, e.g., *"hadir..."*) at the start of every generated clip.
>   3. Always listen to / spot-check the first and last generated clip before handing off for user approval.
> - **Never use ElevenLabs tags** like `[excited]`, `[happy]`, `[sad]`, `[whispers]` — VoiceStudio does not strip unknown tags and will read them aloud.
> - **CosyVoice 3 `>30s` trap:** Existing profile `ele` (`d6e8605f`) is **64.55s**. Sending `profile_id=d6e8605f` to `cosyvoice` raises `AssertionError: do not support extract speech token for audio longer than 30s`. Always trim a 10–15s WAV slice and upload via `ref_audio` when using `ele` with `cosyvoice`.
> - **OmniVoice emotion rule:** Zero-shot cloning mirrors the reference clip's delivery. A calm reference (`Cewe kalem`) stays calm on angry text. Note also that combined `instruct` strings on OmniVoice can produce silence/garbled output when a saved profile is used. For expressive output, use `voxcpm2` (Indonesian) or `cosyvoice` (English/Asian/EU).

### Common Saved Profiles

Query live profiles via `GET <base_url>/profiles`. Frequently used Indonesian profiles:
- `ele` → `profile_id: "d6e8605f"` (64.55s MP3 — trim to 15s for `cosyvoice`)
- `Cewe kalem` → `profile_id: "14729bbc"`

---

## Generating Audio (`POST /generate`)

`POST <base_url>/generate` accepts `multipart/form-data` and returns raw WAV bytes.

Key form fields:
- `engine`: `"voxcpm2"` | `"cosyvoice"` | `"omnivoice"` | `"kittentts"`
- `profile_id`: saved profile ID (or upload `ref_audio` file bytes instead)
- `language`: `"Indonesian"`, `"English"`, etc.
- `text`: script text
- `instruct`: natural-language emotion/delivery direction (works on `voxcpm2` and `cosyvoice`; on `omnivoice` only Voice Design traits like `"female, young adult, whisper"` work without a profile)
- `speed`: float (`0.85`–`1.15`, default `1.0`)
- `class_temperature`: float (`0.0` greedy; `0.2–0.5` for expressive variation on `omnivoice`)
- `num_step`: `"32"` (best quality) or `"16"` (faster)
- `wav_bits`: `"16"` (Standard), `"24"` (Editing), or `"32"` (Float)
- `postprocess_output`: `"false"` to preserve dramatic silences/breaths
- `seed`: optional integer to pin output reproducibility

### Multi-Scene Emotional Story Workflow
1. Generate each emotional beat as a separate `POST /generate` call with its tailored `instruct` (for `voxcpm2`/`cosyvoice`) or `speed`/`class_temperature` (for `omnivoice`).
2. Stitch WAV clips cleanly using Python `wave` with `0.55s–0.8s` of silence frames between scenes.
3. Verify every output file with Python `wave` (check duration, sample rate `48000` vs `24000`, channels, and file size > 0).

---

## Transcribing Audio & Video (Speech-to-Text)

VoiceStudio includes GPU-accelerated ASR (`whisperx`, `faster-whisper`, `faster-whisper-isolated`, `pytorch-whisper` on CUDA, plus `sherpa-onnx-asr` on CPU). Verify live status anytime:
- `GET <base_url>/system/asr-backends` — installed/available ASR backends and CUDA readiness
- `GET <base_url>/models` — check which ASR weights (e.g. `Systran/faster-whisper-large-v3`, `deepdml/faster-whisper-large-v3-turbo-ct2`) have `installed: true`

### Native Endpoint: `POST /transcribe` (Audio or Video)

`POST <base_url>/transcribe` (`multipart/form-data`) accepts **both audio and video files** directly (for video files such as `.mp4`, `.mkv`, `.mov`, VoiceStudio extracts the audio track automatically).

Key form fields:
- `audio`: required file upload (audio or video bytes)
- `mode`:
  - `"accurate"` (**recommended for files/video**): uses the active GPU ASR engine (`whisperx` / `faster-whisper`) with segment and word-level timestamps
  - `"reference"`: uses the active ASR engine without word-level timestamps
  - `"fast"` (default when omitted): fast dictation path (may route to lightweight `sherpa-onnx-asr` without timestamps)
- `diarize`: `"true"` (only in `"accurate"` mode) to add `speaker` labels per segment and a `speakers` list
- `num_speakers`: optional speaker count hint (string integer, e.g. `"2"`)
- `refine`: `"true"` for optional local-LLM punctuation/disfluency cleanup (adds `refined_text` when changed)

Example (`curl`, using env var or `.env` without printing the key):
```bash
curl -sS --fail-with-body -X POST "${VOICESTUDIO_BASE_URL:-http://192.168.1.17:3900}/transcribe" \
  -H "Authorization: Bearer ${VOICESTUDIO_API_KEY:-$OMNIVOICE_API_KEY}" \
  -F "audio=@/path/to/video.mp4" \
  -F "mode=accurate"
```

Response fields: `text`, `segments` (`[{start, end, text, words?, speaker?}]`), `language`, `duration_s`, `transcription_time_s`, `engine` (and `refined_text` if `refine=true` changed the text).

Common errors on `/transcribe`:
- `422` with `detail.code == "no_audio_track"`: the uploaded video has no audio stream (`ffprobe` confirms only a video stream). Report this directly rather than retrying.
- `409`: required ASR model weights are not installed on disk (`GET /models` to inspect).
- `401`: missing or wrong bearer token (`Authorization: Bearer ...`).

### OpenAI-Compatible Endpoints (`/v1/audio/transcriptions` & `/v1/audio/translations`)

Use `POST <base_url>/v1/audio/transcriptions` when you need explicit `language` (ISO 639-1, e.g. `"id"`, `"en"`), `prompt` guidance, or formatted outputs (`response_format`: `"json"`, `"text"`, `"verbose_json"`, `"srt"`, `"vtt"`):
```bash
curl -sS --fail-with-body -X POST "${VOICESTUDIO_BASE_URL:-http://192.168.1.17:3900}/v1/audio/transcriptions" \
  -H "Authorization: Bearer ${VOICESTUDIO_API_KEY:-$OMNIVOICE_API_KEY}" \
  -F "file=@clip.wav" \
  -F "model=whisper-1" \
  -F "language=id" \
  -F "response_format=verbose_json"
```

Use `POST <base_url>/v1/audio/translations` with the same `file`/`model` fields to translate spoken audio directly into English text. For video files on `/v1/audio/*`, prefer `POST /transcribe` (or extract audio to `.wav` with `ffmpeg` first).

---

## Installing Additional Sidecar Engines (Host Only — Docker Workaround)

When logged into `ubuntu-ai` directly, the Web UI in Docker bridge mode shows `Remote installation is disabled` because `engines.py` checks `is_loopback(request.client.host)`.

1. Trigger the official installer from inside the container (`127.0.0.1` passes `is_loopback`):
   ```bash
   API_KEY=$(grep OMNIVOICE_API_KEY /home/rois/projects/voicestudio/deploy/.env | cut -d= -f2)
   docker exec omnivoice-studio-gpu curl -s -X POST \
     -H "Authorization: Bearer $API_KEY" \
     http://127.0.0.1:3900/engines/sidecar/<engine_id>/install
   ```
2. Poll status:
   ```bash
   docker exec omnivoice-studio-gpu curl -s \
     -H "Authorization: Bearer $API_KEY" \
     http://127.0.0.1:3900/engines/sidecar/<engine_id>/install/status
   ```
3. If `uv pip install` times out on large CUDA wheels (`UV_HTTP_TIMEOUT=30s`), pre-install PyTorch+CUDA wheels into the sidecar `.venv` from `/tmp` with `UV_HTTP_TIMEOUT=300`, then re-run step 1.
4. Confirm `available: true` in `GET /engines/tts`.
