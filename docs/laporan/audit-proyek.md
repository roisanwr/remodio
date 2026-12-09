# Laporan audit: proyek vs hasil riset

Tanggal: 8 Des 2026. Objek: `MemberaPromo99k-9x16` dan fondasi engine, commit `5c9977a`.
Metode: baca seluruh `src/` dan `scripts/`, `typecheck` (lolos), render penuh ke folder sementara, ukur dengan ffmpeg/ffprobe, transkripsi voice dengan STT lokal. Kode proyek tidak diubah.

## Ringkasan

Fondasi arsitekturnya **di atas rata-rata**. Hasil videonya **belum**: terlihat seperti slide/landing page yang digeser, dengan teks terlalu kecil untuk HP, tanpa musik dan SFX.

| Dimensi | Nilai (1–5, penilaian saya) |
|---|---|
| Arsitektur & determinisme | 4 |
| Kesesuaian praktik Remotion terbaru | 2,5 |
| Keterbacaan & komposisi | 2 |
| Motion | 2,5 |
| Audio & caption | 1,5 |
| QA & output | 2 |
| Kesiapan sebagai "engine" | 2 |

Bukti visual: [contact sheet](bukti/contact-sheet.png) · [descender terpotong](bukti/descender-terpotong.png) · [ukuran HP](bukti/simulasi-hp.png)

## Yang sudah benar

- Tidak ada CSS animation; semua digerakkan frame.
- Schema Zod, `calculateMetadata`, durasi scene dari manifest audio.
- Preset spring dan safe area terpusat; token brand terpisah.
- `TransitionSeries` dengan overlap dihitung benar.
- Font lewat `@remotion/google-fonts` dengan weight dibatasi.
- Persona brand tertulis jelas (jarang ada).
- Loop QA still sudah menjadi aturan.
- `.env` di-gitignore, TTS pakai seed.

## Temuan — A. Bug yang terlihat (perbaiki dulu)

| # | Temuan | Bukti | Perbaikan |
|---|---|---|---|
| A1 | Ekor huruf g/y/j **terpotong** di semua headline | [bukti](bukti/descender-terpotong.png); `src/components/KineticText.tsx:41` memakai `overflow-hidden` dengan leading ±1.04 | tambah ruang bawah (padding + margin negatif) atau hilangkan overflow |
| A2 | Ucapan TTS kemungkinan salah | STT mendengar "buku **NXL**" (naskah: "& Excel"), "**N3** staff" ("& 3 staf"), "Multi **kebang**" ("Multi-cabang"), "**memberah**". STT bisa keliru, **perlu didengar** | ganti `&` dengan "dan", ejaan fonetik, regenerasi |
| A3 | Morph warna scene 4 terpotong | keyframe sampai frame 230 (`MemberaPromo99k.tsx`, `interpolateColors`), scene hanya ±196 frame | turunkan keyframe dari durasi |
| A4 | Teks keluar safe zone konservatif | caption berakhir di y=1600 dan x=940; batas gabungan Reels y=1560, x=900 | `SAFE_AREAS.vertical` → bawah 360, kanan 180 |
| A5 | Warna output bukan standar | `yuvj420p`, full range, `bt470bg` | `Config.setColorSpace('bt709')` (sudah diuji berhasil) |

## B. Keterbacaan dan komposisi

- Banyak teks 14–24 px (7× `text-base`, 8× `text-xl`, 6× `text-lg`, 4× `text-sm`). Di HP ≈ 4,7–8 pt. Skill resmi: pendukung ≥44 px, headline ≥84 px (di sini 58–76).
- Konten menumpuk di tengah; ±sepertiga kanvas kosong.
- Pola sama di tiap scene: badge pil → headline → kartu.
- Subtitle menampilkan **seluruh kalimat statis**, menduplikasi isi layar.
- Frame 0 hanya latar kosong dan logo kecil: hook terlambat.
- QR 7×7 dan kartu member jelas tiruan; logo penutup butuh kartu putih karena `logo-full.png` tanpa alpha.

## C. Motion

- Semua entrance = fade + geser; semua 4 transisi = `slide` linear.
- Header, progress bar, dan caption berada di dalam scene sehingga ikut tergeser saat transisi.
- Waktu animasi berupa angka frame mati, tidak mengikuti ucapan.
- Layar diam terukur (`freezedetect`, area tengah): **3,6 s** mulai detik 6,5; **2,3 s** mulai 14,3; 1,8 s mulai 2,8; 1,6 s mulai 17,7; ±3,3 s di CTA akhir (yang terakhir ini wajar).

## D. Audio

- Loudness **−17,3 LUFS**, true peak −5 dBFS (target umum −14 / −1).
- Antar file voice −18,6 s.d. −15,4 LUFS.
- Tidak ada musik. Tidak ada SFX; `public/sfx/sfx-catalog.json` kosong, field `transitionSfx` di schema tidak dipakai.
- Tidak ada timestamp kata, padahal VoiceStudio sudah mendukung dan `@remotion/captions` terpasang tapi tidak dipakai.

## E. Praktik Remotion dan setup

| Temuan | Seharusnya |
|---|---|
| Skill Remotion hanya di `.agents/skills/`; **Claude Code tidak memuatnya** | pasang juga ke `.claude/skills/` |
| `Audio` diimpor dari `remotion` | `@remotion/media` |
| String `transform`, tanpa `Interactive.*` | `translate`/`scale` inline, elemen bernama |
| Tidak ada ESLint Remotion | pasang |
| Tidak ada `layout-utils`; panjang teks dari Studio bisa merusak layout | `fitText` |
| `qa:stills` bundle ulang tiap frame | `remotion render --frames=...` sekali jalan |
| Remotion 4.0.548 | 4.0.549 tersedia (tidak mendesak) |

## F. Arsitektur engine

- `MemberaPromo99k.tsx` ±900 baris, 5 scene tetap; isi kartu, statistik, dan peran staf **hardcode**, tidak ada di schema.
- `calculateMetadata`, `generate-tts.ts` khusus Membera.
- `EngineStarter` dan Membera tidak berbagi primitive scene. Video kedua berarti menyalin file.
- Durasi bergantung manifest di default props; mengubah `voiceoverText` di Studio tidak mengubah audio.

## G. Klaim di video yang perlu kamu verifikasi

Dibandingkan dengan `brands/membera/persona.md`:

| Klaim di layar | Status |
|---|---|
| "Rp 50.000.000+" custom app, "Rp 2.000.000/bln" software lain | tidak ada sumbernya; berisiko sebagai klaim iklan |
| "Kuota sesi PT otomatis terpotong" pada paket 99rb | persona menaruh PT Booking di paket **Growth** |
| "nol biaya setup", "Check-in 1 Detik", "demo gratis" | tidak tercantum di persona |
| "(FIFO)" di layar | jargon teknis; persona melarang gaya ini |
| Persona minta font body **Geist**; teks sekunder `#475569` | kode memakai Plus Jakarta saja dan `#334155` |

## H. Lisensi

Kalau Membera/timmu 4 orang atau lebih, Remotion butuh Company License (lihat [01](../riset/01-fondasi-teknis.md#7-lisensi-wajib-dicek)).

## Keterbatasan audit

- Saya menilai dari frame dan pengukuran, tidak menonton gerak real-time atau mendengar audio.
- Safe zone dan loudness bersandar pada sumber pihak ketiga.
- Crawl4AI tidak dipakai (token tidak tersedia); tidak ada alat pihak ketiga yang dijalankan.
