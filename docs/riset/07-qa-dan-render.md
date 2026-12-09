# 07 — QA dan render

Prinsip dari remotion-qa: **ukur file hasil render**, jangan angka di kode. Prinsip video-shotcraft: pembuat tidak boleh jadi satu-satunya pemeriksa.

## 1. Gerbang otomatis

| Cek | Cara | Lolos bila |
|---|---|---|
| Tipe | `npm run typecheck` | 0 error |
| Lint determinisme | ESLint Remotion | 0 error |
| Storyboard | validator Zod + aturan | panjang teks, klaim punya sumber |
| Ucapan TTS | STT vs naskah | beda hanya ejaan yang disetujui |
| Overflow teks | `fitText` / `fillTextBox` | tidak melewati kotak |
| Ukuran font minimum | token + assert | sesuai tabel di 04 |
| Warna | `ffprobe` | `bt709`, `yuv420p`, `tv` |
| Loudness | `ebur128` | −14 ±1 LUFS, TP ≤ −1 |
| Dead air | `freezedetect` | tidak ada diam > waktu baca + 1 s |
| Safe zone | overlay / remotion-qa | tidak ada teks di zona UI |

```bash
ffmpeg -i out.mp4 -vf "freezedetect=n=-55dB:d=1" -an -f null -
ffprobe -v error -select_streams v -show_entries stream=pix_fmt,color_range,color_space -of default=nw=1 out.mp4
ffmpeg -i out.mp4 -vf "fps=1,scale=270:480,tile=6x5" -frames:v 1 contact.png
```

## 2. Cek visual

- Frame 0 (apakah sudah menjual?).
- Tiap scene: saat masuk, saat mapan, tepat sebelum transisi.
- **Frame di tengah transisi.**
- Zoom 300% pada teks (descender terpotong, blur).
- Kecilkan ke lebar 360 px (simulasi HP).
- Tonton sekali tanpa suara, sekali hanya suara.

## 3. Render

```powershell
npm run render -- MemberaPromo99k-9x16 out/membera.mp4 --color-space=bt709 --jpeg-quality=92
```

Simpan bersama MP4: props JSON yang dipakai, versi Remotion, laporan QA.
