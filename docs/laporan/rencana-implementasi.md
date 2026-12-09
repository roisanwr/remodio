# Draf rencana implementasi (untuk didiskusikan, belum dikerjakan)

> **Diperbarui 8 Des 2026:** video Membera hanya tes, jadi tidak dipoles. Arah sekarang: skill produksi untuk explainer konsep 9:16 bernarasi TTS. Lihat [rancangan skill](rancangan-skill.md). Daftar di bawah adalah draf awal.

## Keputusan yang perlu darimu

1. **Arah utama:** (a) sempurnakan video Membera dulu lalu ekstrak jadi engine — *saran saya*; atau (b) bangun engine multi-brand dulu.
2. **Gaya visual Membera:** tetap light editorial tapi jauh lebih besar dan berani; atau ganti arah (dipilih lewat 3 styleframe).
3. **Aset nyata:** adakah screenshot/akses demo app Membera, logo SVG/transparan, footage gym? Ini pengungkit kualitas terbesar.
4. **Klaim** di audit bagian G: mana yang benar?
5. **Musik:** kamu sediakan, atau saya carikan yang CC0/berlisensi?
6. **Ukuran tim** (lisensi Remotion).
7. **Agent:** Claude Code saja atau juga Antigravity? (menentukan lokasi skill)

## Tahapan

| Fase | Isi | Besar | Selesai bila |
|---|---|---|---|
| **0. Setup** | skill ke `.claude/skills`, `@remotion/media`, `layout-utils`, ESLint, config bt709/CRF, safe area baru | kecil | typecheck + lint lolos, `ffprobe` bt709 |
| **1. Perbaikan cepat** | A1–A4, TTS ulang, normalisasi loudness, qa still sekali jalan | kecil | descender utuh, STT cocok, −14 LUFS |
| **2. Audio & caption** | skrip TTS → STT → `Caption[]`; caption per kata; animasi dipicu kata; SFX cue sheet; musik + ducking | sedang | tidak ada dead air di luar CTA |
| **3. Desain ulang** | `DESIGN.md`, 3 styleframe, skala tipografi, layout per scene berbeda, layer persisten di luar transisi, aset asli | besar | kamu setuju di HP |
| **4. QA otomatis** | `npm run qa` (loudness, warna, freeze, safe zone, contact sheet) + reviewer konteks bersih | sedang | satu perintah, laporan lulus/gagal |
| **5. Engine** | `storyboard.json` + library shot + validator + `claims.md`; template brief; multi-rasio | besar | video kedua dibuat tanpa menulis komponen baru |
| **6. Opsional** | Elements/Remocn/snapcn, generator SFX lokal, varian A/B hook, publish | — | |

Fase 0–1 aman dikerjakan kapan saja tanpa menunggu keputusan desain.

## Ukuran keberhasilan

- Terbaca di layar 360 px tanpa memperbesar.
- Pesan inti tertangkap dari 3 detik pertama, dengan dan tanpa suara.
- Semua angka punya sumber.
- Lolos semua gerbang di [07](../riset/07-qa-dan-render.md).
- Setelah tayang: pantau retensi 3 detik, rata-rata waktu tonton, shares; ubah satu variabel per iterasi.
