# 05 — Audio, voiceover, dan caption

Audio adalah setengah dari kualitas yang dirasakan.

## 1. Urutan produksi

naskah → TTS per scene → cek ucapan (STT) → normalisasi → timestamp per kata → durasi scene & keyframe diturunkan dari audio → caption → SFX → musik → mix → master.

## 2. Naskah dan TTS

- Anggaran kata: ±2,5 kata/detik (150 wpm) sebagai estimasi; TTS menyimpang, ukur hasilnya (agent-video-toolkit `docs/timing.md`).
- Normalisasi teks untuk TTS: `&` → "dan", singkatan dieja sesuai ucapan, angka dalam kata bila perlu, nama brand diberi ejaan fonetik bila salah baca.
- Pisahkan `spokenText` dan `displayText`.
- Tiap file TTS **dites balik dengan STT**; bandingkan dengan naskah; yang beda didengar manusia.
- Pangkas senyap awal/akhir.

## 3. Caption tersinkron

Format resmi `@remotion/captions`:

```ts
type Caption = { text: string; startMs: number; endMs: number; timestampMs: number | null; confidence: number | null };
```

- Spasi ditulis **di depan** tiap kata.
- `createTikTokStyleCaptions({ captions, combineTokensWithinMilliseconds: 1200 })` membuat "halaman" 2–5 kata.
- Tampilkan dengan Elements resmi (word highlight / popping word) lalu sesuaikan ke brand.
- **Ambil waktu dari STT, ambil teks dari naskah.** STT bisa salah eja ("Membera" → "memberah"); jangan tampilkan hasil STT mentah.
- TikTok menyarankan 5–10 kata per detik untuk teks.
- Jangan dobel: kalau headline layar sudah sama dengan ucapan, caption cukup kecil perannya atau headline disingkat.

Pemetaan dari VoiceStudio:

```ts
const captions: Caption[] = result.words.map((w, i) => ({
  text: (i ? " " : "") + scriptWords[i], // sejajarkan; bila jumlah beda, perlu alignment
  startMs: w.start * 1000,
  endMs: w.end * 1000,
  timestampMs: ((w.start + w.end) / 2) * 1000,
  confidence: null,
}));
```

Timestamp kata juga dipakai untuk **memicu animasi tepat saat kata diucapkan** (harga muncul saat "99 ribu"), bukan angka frame yang dikira-kira.

## 4. SFX

- `<Audio src="https://remotion.media/whoosh.wav" />` — skill resmi menyediakan daftar (whoosh, whip, switch, mouse-click, ding, page-turn, shutter, dll.). Untuk produksi, **unduh ke `public/sfx/`** agar render tidak bergantung jaringan. Cek lisensi tiap file sebelum komersial; daftar itu juga berisi meme sound yang tidak cocok untuk brand.
- Sumber lain: Freesound (filter CC0), `soundcn`, atau generator VoiceStudio (perlu instal model).
- Cue sheet terpusat: `{ frame, src, volume, alasan }[]`, dihitung relatif terhadap awal scene.
- Kosakata promo produk: whoosh (gerak), impact (mendarat), riser (antisipasi), foley nyata (klik, scan). Hindari bunyi "game".
- Pasang setelah gambar terkunci. Kalau timing berubah, cek ulang semua cue.
- Rumus video-shotcraft: `from = frame_puncak_target − jeda_puncak_file − offset_output` (AAC priming ±1,3 frame; ukur sendiri).

## 5. Musik

- Pilih sesuai energi brand, **diuji di dalam video**.
- Ducking saat voice: volume musik diturunkan lewat `volume={interpolate(...)}`; titik awal ±0,10–0,18 saat bicara, 0,3–0,4 saat jeda (volume = pengali; sesuaikan dengan file).
- Kalau musik ber-beat kuat: analisis BPM dulu, letakkan potongan di beat.
- Simpan `public/music/LICENSES.md`. Musik "trending" di aplikasi tidak otomatis boleh untuk iklan.

## 6. Loudness dan master

Tidak ada spesifikasi resmi TikTok/Reels yang ditemukan. Konvensi yang paling konsisten antar sumber pihak ketiga: **−14 LUFS integrated, true peak ≤ −1 dBTP**.

Two-pass ffmpeg setelah render (video disalin, tidak di-encode ulang):

```bash
ffmpeg -i in.mp4 -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null -
ffmpeg -i in.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=..:measured_TP=..:measured_LRA=..:measured_thresh=..:linear=true -ar 48000 -c:a aac -b:a 192k out.mp4
```

Normalkan juga tiap file voice agar volume antar scene rata.

Cek: `ffmpeg -i out.mp4 -af ebur128=peak=true -f null -`
