# 02 — Setup agent, skill, dan tooling

## 1. Skill resmi Remotion

Sumber: [Agent Skills](https://www.remotion.dev/docs/agents/skills), repo `remotion-dev/skills`.

```powershell
npx remotion skills add
```

```powershell
npx remotion skills update
```

Isi: `remotion-best-practices` (router), `remotion-create`, `remotion-markup`, `remotion-interactivity`, `remotion-studio`, `remotion-render`, `remotion-captions`, `remotion-elements`, `remotion-multimedia`, `remotion-maps`, `remotion-saas`, `remotion-docs`, `remotion-license`, `remotion-upgrade`.

**Lokasi penting.** Claude Code memuat skill proyek dari `.claude/skills/`. Folder `.agents/skills/` dipakai agent lain (misalnya Antigravity). Di proyek ini skill Remotion hanya ada di `.agents/skills/`, sehingga **Claude Code tidak mendaftarkannya sebagai skill** (di sesi riset ini yang muncul hanya `local-tool-stack`). Claude baru membacanya kalau ingat instruksi di `AGENTS.md`.

Alternatif resmi: [plugin Claude Code Remotion](https://www.remotion.dev/docs/agents/claude-code-plugin).

## 2. Cara agent membaca dokumentasi terkini

- Tambahkan `.md` ke URL docs: `https://www.remotion.dev/docs/sequence.md`.
- Indeks: `https://www.remotion.dev/llms.txt`.
- Skill `remotion-docs` memakai pencarian Algolia.
- MCP: `https://remotion.dev/mcp` (Skills over MCP, **eksperimental**; resmi masih menyarankan skill biasa).

## 3. Studio sebagai ruang kerja bersama

Alur resmi: jalankan Studio dulu, biarkan terbuka, agent mengedit, manusia melihat dan mengarahkan.

- Markup `Interactive.*` + `name` membuat elemen bisa dipilih, digeser, di-trim di timeline Studio.
- [WebMCP](https://www.remotion.dev/docs/agents/webmcp) memberi agent akses ke Studio (seleksi, playhead, error, geometri elemen). Saat ini menurut docs hanya Codex yang mendukungnya di antara harness besar.

## 4. Paket yang layak dipasang

| Paket | Guna | Prioritas |
|---|---|---|
| `@remotion/media` | Audio/Video modern | Tinggi |
| `@remotion/layout-utils` | Teks anti-overflow | Tinggi |
| `@remotion/eslint-config` / `eslint-plugin` | Menangkap kesalahan determinisme saat menulis | Tinggi |
| `@remotion/effects` | Efek piksel | Sedang |
| `@remotion/shapes`, `@remotion/paths` | Bentuk dan animasi garis | Sedang |
| `@remotion/motion-blur` | Motion blur kamera | Rendah |
| `@remotion/whisper-webgpu` | Transkripsi lokal (butuh GPU kompatibel) | Opsional; VoiceStudio sudah cukup |
| `@remotion/lottie`, `@remotion/rive`, `@remotion/three` | Aset ilustrasi / 3D | Saat dibutuhkan |

## 5. Local tool stack: peran dalam produksi video

| Layanan | Peran | Status saat riset |
|---|---|---|
| VoiceStudio :3900 | TTS, **STT dengan timestamp per kata** (diuji berhasil, bahasa `id`), SFX generator | TTS & STT jalan. SFX **belum terpasang** (model MOSS-SoundEffect, ±11 GB, Apache-2.0) |
| SearXNG :8080 | Riset topik, referensi | Jalan, tapi relevansi sering buruk untuk query non-merek |
| Crawl4AI :11235 | Ambil isi web, screenshot halaman produk | Butuh `CRAWL4AI_API_TOKEN` yang tidak ada di environment sesi ini, jadi tidak dipakai |
| FlareSolverr :8191 | Halaman ber-Cloudflare | Tidak diperlukan |

Contoh STT per kata:

```bash
curl -s http://192.168.1.17:3900/v1/audio/transcriptions \
  -H "Authorization: Bearer $VOICESTUDIO_API_KEY" \
  -F file=@scene.wav -F model=whisper-1 -F language=id \
  -F response_format=verbose_json -F 'timestamp_granularities[]=word'
```

## 6. Struktur proyek yang disarankan untuk "engine"

```
brands/<brand>/        persona.md, DESIGN.md (token visual+motion), claims.md (fakta terverifikasi)
videos/<slug>/         brief.md, storyboard.json, captions/, qa-report.md
src/design-system/     tokens (warna, tipografi, spacing, motion), safe area per platform
src/primitives/        Headline, Card, Counter, DeviceFrame, Caption
src/scenes/            satu file per jenis shot, schema Zod sendiri
src/compositions/      perakit generik: storyboard.json → TransitionSeries
src/audio/             SFX cue sheet, ducking
public/                audio, sfx, music (+ LICENSES.md), footage, screenshot
scripts/               tts, align, normalize, qa, render
.claude/skills/        skill resmi + skill proyek
```

Prinsip dari praktisi dan BrewReel: **aturan keras ditegakkan di kode** (token, primitive, validator), bukan hanya prosa di `CLAUDE.md`. Makin sedikit keputusan visual yang harus dikarang model tiap kali, makin konsisten hasilnya.
