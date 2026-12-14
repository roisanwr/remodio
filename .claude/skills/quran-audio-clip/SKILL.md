---
name: quran-audio-clip
description: Mengunduh audio tilawah Al-Qur'an asli dari Qari terkenal (EveryAyah.com, gratis & jernih per-ayat), memverifikasi teks Arab berharakat resmi (Quran.com API), mendeteksi jeda waqaf, memotong sebagian ayat secara rapi dengan fade & normalisasi loudness, serta menyerahkan hasilnya untuk diverifikasi user sebelum tahap storyboard/render. Pakai setiap kali proyek video membutuhkan audio tilawah Al-Qur'an asli.
---

# Quran Audio Clip (`quran-audio-clip`)

Standar resmi untuk mengambil **audio tilawah Al-Qur'an asli (bukan AI TTS)** dan **teks Arab berharakat terverifikasi** untuk produksi video Reels/explainer.

> **Aturan Wajib**:
> 1. **Jangan pernah membacakan ayat Al-Qur'an dengan AI TTS.** Selalu gunakan rekaman Qari asli.
> 2. **Jangan mengetik harakat ayat hanya dari ingatan.** Selalu verifikasi teks Arab Uthmani/Imla'ei lewat Quran.com API (`fetch_ayah.py` melakukan ini otomatis).
> 3. **Jangan memotong ayat di tengah kata atau mad.** Selalu cari jeda napas/waqaf alami menggunakan deteksi hening (`silencedetect`) + transkripsi, lalu beri *fade-out* lembut.
> 4. **Wajib ACC User sebelum lanjut produksi.** Setelah memotong/menyatukan audio, serahkan path file audio ke user agar didengarkan dan dikonfirmasi dulu.

---

## Cara Kerja Pengambilan Ayat (EveryAyah + Quran.com)

1. **Sumber Audio**: Arsip gratis per-ayat [EveryAyah.com](https://everyayah.com) dengan format URL deterministik:
   ```text
   https://everyayah.com/data/<qari_folder>/<SSS><AAA>.mp3
   ```
   - `<SSS>` = nomor surah 3 digit (`001` = Al-Fatihah, `002` = Al-Baqarah, `105` = Al-Fil).
   - `<AAA>` = nomor ayat 3 digit (`001`–`286`).
   - Contoh: Q.S. Al-Baqarah ayat 186 oleh Syaikh Yasser Al-Dosari → `https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/002186.mp3`.
2. **Sumber Teks Arab Resmi**: `https://api.quran.com/api/v4/verses/by_key/<S>:<A>?fields=text_uthmani,text_imlaei` (JSON gratis tanpa API key).

Daftar lengkap Qari terverifikasi (`HTTP 200`) beserta karakter suaranya ada di [references/qari-catalog.md](references/qari-catalog.md).

---

## Prosedur Penggunaan Script `fetch_ayah.py`

### 1. Lihat Daftar Qari Tersedia
```bash
python3 .claude/skills/quran-audio-clip/scripts/fetch_ayah.py --list-qaris
```

### 2. Unduh Ayat Utuh + Verifikasi Teks + Deteksi Jeda Waqaf
```bash
python3 .claude/skills/quran-audio-clip/scripts/fetch_ayah.py \
  --surah 2 --ayah 186 --qari yasser \
  --out-dir projects/<slug>/audio
```
Perintah ini otomatis:
- Mengunduh `<qari>_002186_full.mp3`
- Menyimpan teks Arab resmi ke `ayah_002_186_text.json`
- Menjalankan `ffmpeg silencedetect` dan mencetak daftar **titik jeda/waqaf alami** (detik mulai–selesai hening) agar kita tahu persis di detik mana aman memotong sebagian ayat!

### 3. Potong Sebagian Ayat (Opsional, Jika Hanya Ambil Penggalan)
Setelah memeriksa titik waqaf (dan/atau transkripsi VoiceStudio `/transcribe` `mode=accurate`), jalankan ulang dengan `--start` dan `--end`:
```bash
python3 .claude/skills/quran-audio-clip/scripts/fetch_ayah.py \
  --surah 2 --ayah 186 --qari yasser \
  --start 0.0 --end 11.85 \
  --out-dir projects/<slug>/audio
```
Hasilnya (`<qari>_002186_clip.wav`):
- Dipotong tepat di titik waqaf dengan `afade in 0.10s` dan `afade out 0.50s` (tidak pernah terputus kasar).
- Dinormalisasi ke **`-16 LUFS`**, **`48 kHz stereo`** agar volume dan *sample rate*-nya menyatu mulus dengan VO Indonesia dari VoiceStudio (`voxcpm2`).

### 4. Gabung Multi-Ayat (Jika 1 Surah Pendek, mis. Al-Fil 1–5)
Unduh tiap ayat (`--ayah 1`, `--ayah 2`, ...), lalu gabungkan secara berurutan dengan jeda alami `0.35–0.55s` antar ayat menggunakan `ffmpeg concat` sambil mencatat `start/end` tiap ayat ke `timing.json`.

---

## Checklist Verifikasi (Wajib Sebelum Lanjut ke Storyboard!)
1. File audio hasil unduh/potong ada dan berdurasi sesuai (`ffprobe`).
2. Tidak ada huruf/mad yang terpotong di awal atau akhir klip (dengarkan langsung).
3. Teks Arab yang akan ditampilkan di kartu ayat cocok 100% dengan `ayah_SSS_AAA_text.json` (harakat & ejaan benar).
4. **Serahkan path file audio + teks Arab ke user untuk di-ACC** sebelum melangkah ke tahap Storyboard / Blender!
