---
name: video-produksi
description: Membuat suara TTS, caption, dan merender MP4 dari videos/<slug>/storyboard.json yang sudah disetujui. Pakai setelah video-storyboard, atau saat user minta render ulang, ganti suara, perbaiki ucapan, atau menambah musik.
---

# video-produksi

Masukan: `storyboard.json` yang sudah disetujui.

## 1. Suara

```bash
npm run voice -- <slug>
```

Butuh `VOICESTUDIO_API_KEY` di `.env` (jangan pernah ditampilkan atau di-commit).
Skrip membuat TTS per scene, memangkas hening, menyamakan kekerasan, mentranskripsi balik,
lalu menulis `voice.json`, `captions.json`, `voice-report.md`. Scene yang tidak berubah tidak dibuat ulang
(`--force` untuk semua).

- Baca `voice-report.md`. Sebutkan ke user scene yang cocok <90% supaya didengarkan.
  STT menulis angka sebagai digit, jadi tidak semua selisih berarti salah ucap.
- Salah ucap: ubah ejaan di `ucap` (mis. "en tiga"), taruh ejaan benar di `tulis`, jalankan lagi.
- Kamu tidak bisa mendengar audio. Jangan bilang suaranya bagus; minta user mendengarkan.

### Suara

- Default: voice `default` dengan `instruct: "female"`. **Pakai satu tag saja.** Gabungan seperti
  "male, young adult, moderate pitch" sering menghasilkan hening atau ucapan ngawur.
- Voice default tidak menjamin timbre identik antar scene. Untuk suara yang benar-benar tetap,
  isi `suaraTts.voice` dengan nama profil VoiceStudio.
- Profil kloning adalah suara orang sungguhan. Pakai hanya bila user sendiri yang memilihnya.

## 2. Musik (opsional)

Hanya file yang user punya atau yang lisensinya jelas. Taruh di `public/music/`, lalu:

```json
"musik": { "src": "music/nama.mp3", "volume": 0.12 }
```

Ducking saat ada narasi sudah otomatis. SFX ada di `public/sfx/` dengan asal dan lisensinya di
`sfx-catalog.json`. File baru harus jelas lisensinya (lihat `docs/riset/08-musik-dan-sfx.md`) dan dicatat di sana.

## 3. Render

```bash
npm run check -- <slug>
npm run render:explainer -- <slug> --draft
npm run render:explainer -- <slug>
```

`--draft` merender setengah resolusi ke `out/draft.mp4`. Tanpa flag menghasilkan `out/<slug>.mp4`
(1080×1920, bt709, −14 LUFS).

## Kalau perlu mengubah kode

Ikuti skill resmi `remotion-best-practices`. Gerak hanya dari `useCurrentFrame()`.
Setelah mengubah `src/explainer/`: `npm run typecheck`, `npm run lint`, `npm run qa -- --galeri`.

## Selesai

Lanjut ke skill `video-review` sebelum menyerahkan hasil.
