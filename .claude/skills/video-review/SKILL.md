---
name: video-review
description: Memeriksa draf video explainer (QA otomatis, visual, dan isi) sebelum diserahkan ke user. Pakai setiap kali ada MP4 baru, atau saat user minta review, cek, atau "kenapa videonya kurang bagus".
---

# video-review

## 1. Otomatis

```bash
npm run qa -- <slug>
```

Memeriksa: typecheck, aturan storyboard, ukuran font, zona aman, tabrakan dengan caption,
warna bt709, −14 LUFS, durasi, layar diam. Hasil di `videos/<slug>/qa.md`.

Lolos otomatis **belum berarti bagus**. Lanjutkan ke bawah.

## 2. Visual — lihat gambarnya sendiri

Buka `out/qa/contact-sheet.png` (petaknya kira-kira selebar layar HP) dan beberapa `transisi-*.png`.

- Frame 0 sudah menarik dan terbaca sebagai thumbnail?
- Ada yang bertumpuk, terpotong, huruf g/y/j terpangkas, atau satu kata menggantung?
- Ada scene yang terlihat kosong atau mirip scene sebelumnya?
- Teks terbaca tanpa memperbesar?

Untuk momen di tengah scene, ambil sampel dari MP4:

```bash
ffmpeg -y -i videos/<slug>/out/<slug>.mp4 -vf "fps=1/2.4,scale=216:384,tile=5x4:padding=6:color=white" -frames:v 1 <folder-sementara>/sampel.png
```

## 3. Isi — pembaca berkonteks bersih

Jalankan satu subagent (bukan fork) supaya penilaiannya tidak terpengaruh proses pembuatan.
Beri hanya path `contact-sheet.png`, `captions.json`, dan `riset.md`, lalu tanyakan:

1. Dari gambar saja (tanpa suara), apa yang dijelaskan video ini?
2. Pertanyaan di hook terjawab? Di bagian mana?
3. Ada klaim di narasi atau layar yang tidak ada di `riset.md`, atau dilebih-lebihkan?
4. Di titik mana penonton paling mungkin pergi, dan kenapa?

Tambahkan jawabannya ke `qa.md`. Kalau subagent tidak tersedia, jawab sendiri dan sebutkan itu.

## 4. Perbaiki

- Setiap temuan disertai scene dan nomor frame.
- Maksimal 2 putaran perbaikan otomatis, lalu laporkan sisanya.
- Perubahan naskah atau alur yang berarti harus disetujui user dulu.

## 5. Serahkan

Kirim path MP4 dan minta user **menontonnya di HP dengan suara**. Sebutkan yang belum bisa kamu nilai:
bunyi suara, pelafalan, rasa tempo. Master dianggap final setelah user setuju.
