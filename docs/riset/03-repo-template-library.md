# 03 — Repo, template, dan library

Angka bintang dan tanggal diambil lewat `gh` pada 8 Des 2026. Bintang bukan bukti mutu.
"Dibaca" berarti kodenya/dokumennya diperiksa; **tidak ada kode pihak ketiga yang dijalankan**.

## 1. Resmi

### Template `npx create-video@latest`
`blank`, `hello-world`, `tiktok`, `prompt-to-video`, `prompt-to-motion-graphics`, `audiogram`, `music-visualization`, `three`, `skia`, `overlay`, `still`, `code-hike`, `recorder`, `stargazer`, `element-library`, `render-server`, `next`, `react-router`, `vercel`, `electron`.

Paling relevan:
- **`tiktok`** — pola caption per kata (Whisper → halaman caption).
- **`prompt-to-video`** — cerita + gambar + voiceover dari prompt.
- **`prompt-to-motion-graphics`** (dibaca) — system prompt resmi + "skill" per domain (typography, social-media, transitions, charts) yang disuntikkan sesuai isi permintaan.
- **`element-library`** — kalau mau punya pustaka komponen sendiri.

### Elements
Komponen siap pakai yang disalin ke proyek sebagai source ([indeks](https://www.remotion.dev/elements/index.md)): caption (basic, rounded, moving pill, popping word, word highlight), chart, number counter, lower third, **Social Safe Zones**, text marker/strike/circle, audio visualizer, background.

```powershell
npx remotion elements use https://www.remotion.dev/elements/captions/word-highlight-captions/ --composition MemberaPromo99k-9x16 --dry-run
```

## 2. Pustaka komponen

| Repo | ★ | Lisensi | Catatan |
|---|---|---|---|
| [Remocn](https://github.com/Remocn/remocn) | 2128 | MIT | Terbaik untuk agent: [indeks `llms-components.txt`](https://remocn.dev/llms-components.txt) memuat "Looks like / Use for / Avoid for / Length / Vibe". Terdaftar sebagai Element Library resmi |
| [snapcn](https://github.com/shadcn-labs/snapcn) | 788 | MIT | Komponen demo produk (device frame, terminal, UI). Element Library resmi. **Cocok untuk Membera** |
| [remotion-bits](https://github.com/av/remotion-bits) | 525 | tidak terdeteksi | Jangan salin kode sebelum lisensinya jelas |
| [remotion-ui](https://github.com/riaz37/remotion-ui) | 96 | MIT | Alternatif |
| [onda](https://github.com/degueba/onda) | 34 | MIT | Komponen + transisi |
| [RenderComp free templates](https://github.com/RenderComp/free-remotion-templates) | 29 | MIT | Template jadi |

Aturan: satu video satu "vibe". Jangan campur komponen dari banyak pustaka tanpa disamakan ke token brand.

## 3. Skill dan sistem produksi untuk agent

### [video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) — ★25,8k, Apache-2.0 (dibaca)
Referensi craft paling dalam yang ditemukan: 124+ kartu resep shot, galeri sampel, pipeline 8 tahap, aturan estetika berbasis kasus revisi nyata, desain suara, sinkronisasi beat, checklist review independen.
- **Ambil:** aturan estetika, cue sheet SFX, rumus offset audio, tahapan brief → styleframe → storyboard, beberapa shot card.
- **Hati-hati:** dokumen berbahasa Mandarin; fokus 16:9 produk web; SKILL-nya meminta agent mempromosikan akun pembuat saat serah terima dan punya modul publish ke sosial. Kalau dipasang utuh, bagian itu ikut. Lebih aman mengambil idenya.

### [BrewReel](https://github.com/Finderchangchang/brewreel) — ★196, Apache-2.0 (dibaca)
Pola arsitektur yang sangat relevan: agent **hanya menulis `storyboard.json`** (pilih shot, isi teks); validator menolak teks kepanjangan, klaim angka tanpa sumber, template klise; satu perintah merender dan membuat contact sheet + manifest.
- **Ambil:** `meta.facts` (setiap angka di layar harus punya sumber), validator storyboard, laporan hasil render.
- Bahasa & aturan industrinya berorientasi Tiongkok.

### [agent-video-toolkit](https://github.com/digitalsamba/agent-video-toolkit) — ★3k, MIT (dibaca sebagian)
Workspace lengkap: template, brand system, tools voiceover/musik/caption/loudness/QC. Punya panduan timing (anggaran kata, drift durasi TTS).
- **Ambil:** struktur `brands/`, anggaran kata, ide `sync_timing`, `copy_lint`, `qc`.
- Banyak bergantung pada GPU cloud (Modal/RunPod).

### [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) — ★86k, **AGPL-3.0** (tidak dibaca isinya)
Sistem produksi agentik besar. AGPL punya kewajiban membuka source kalau dipakai sebagai layanan. Jadikan referensi saja.

## 4. Alat QA

| Alat | Fungsi | Catatan |
|---|---|---|
| [remotion-qa](https://github.com/GroMarketing/remotion-qa) (MIT, dibaca) | Dead air, teks terlalu cepat, intrusi safe zone, ukuran font minimum — diukur dari **MP4 hasil render** | Repo baru, ★0, tapi tercantum di [Resources resmi](https://www.remotion.dev/docs/resources) |
| [audio-bed-check](https://github.com/oo-pibe/audio-bed-check) (MIT) | Loop/lompatan level musik, pemisahan voice vs bed | Repo baru |

## 5. Proyek contoh untuk dipelajari
[github-unwrapped](https://github.com/remotion-dev/github-unwrapped) (produksi nyata skala besar), [Podcast Maker](https://github.com/FelippeChemello/podcast-maker), dan daftar lengkap di [Resources](https://www.remotion.dev/docs/resources).

## 6. Rekomendasi

1. Pasang skill resmi ke `.claude/skills/` (wajib).
2. Pakai Elements resmi untuk caption dan safe zone.
3. Tambah Remocn / snapcn sebagai Element Library, ambil per komponen.
4. Tiru arsitektur BrewReel (storyboard + validator) dan aturan estetika video-shotcraft; jangan pasang utuh.
5. Port pemeriksaan ala remotion-qa ke skrip QA proyek, atau pakai paketnya setelah kodenya ditinjau.
