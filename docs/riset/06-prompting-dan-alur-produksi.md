# 06 — Prompting dan alur produksi

## 1. Pelajaran utama

- Contoh di [galeri prompt resmi](https://www.remotion.dev/prompts) merentang dari satu kalimat ("promo gaya presentasi Apple, cek website untuk aset, ±20 detik") sampai spesifikasi per scene dengan jumlah frame, warna, dan teks persis. Satu contoh bagus meminta agent **"grill me with questions"** dulu sebelum membuat.
- Praktisi berulang kali melaporkan: rencanakan/storyboard dulu, iterasi **per scene**, model menulis kode yang masuk akal tetapi belum punya selera, dan kesalahan paling sering adalah pacing ([demoeditor](https://demoeditor.com/articles/remotion-claude-code-launch-video), [rohithrangaraju](https://www.rohithrangaraju.com/feed/agentic/coding-a-product-demo-with-remotion-and-claude); anekdot, bukan studi).
- Agent tidak "melihat" gerak. Wajib diberi mata: still, contact sheet, pengukuran dari MP4.

## 2. Pipeline dengan gerbang

| # | Tahap | Keluaran | Gerbang |
|---|---|---|---|
| 0 | Brief | `brief.md` | kamu setuju tujuan, audiens, 1 pesan, CTA |
| 1 | Fakta & aset | `claims.md`, folder aset | setiap angka punya sumber |
| 2 | Arah visual | 2–3 styleframe (still) | kamu pilih satu |
| 3 | Naskah + storyboard | `storyboard.json` | disetujui sebelum kode |
| 4 | Audio dulu | voice, timestamp, musik | ucapan benar |
| 5 | Implementasi per scene | komponen | still tiap scene dicek |
| 6 | Suara | SFX, mix | |
| 7 | QA | laporan + contact sheet | lolos otomatis |
| 8 | Review independen | catatan reviewer konteks bersih | |
| 9 | Render master | MP4 | kamu tonton di HP |

Langkah 2 adalah yang paling menghemat: berdebat soal gaya di gambar diam jauh lebih murah daripada di video jadi.

## 3. Template brief

```markdown
# Brief: <judul>
Tujuan (satu): 
Audiens & momen mereka menonton: 
Satu pesan yang harus diingat: 
Hook (3 detik pertama, teks + gambar): 
Bukti (fakta + sumber): 
CTA (persis): 
Platform / rasio / durasi: 
Nada: 3 kata sifat. Bukan: 3 kata sifat
Referensi (link + apa yang disukai): 
Aset tersedia: 
Dilarang: 
```

## 4. Format storyboard per scene

```
id · durasi(ikut audio) · tujuan scene · satu fokus visual · teks layar (≤7 kata)
· naskah ucap · aset · gerak utama · transisi keluar · SFX
```

## 5. Template prompt

**Memulai:**
> /remotion-best-practices Baca `brands/<brand>/persona.md`, `DESIGN.md`, dan `videos/<slug>/brief.md`. Jangan tulis kode dulu. Tanyai aku sampai jelas, lalu usulkan 3 arah visual beserta alasannya.

**Styleframe:**
> Buat still untuk hook, scene bukti, dan CTA pada arah #2. Cek di ukuran HP. Tampilkan ketiganya.

**Implementasi:**
> Implementasikan scene `<id>` saja sesuai storyboard. Pakai token dari design system, elemen Interactive bernama. Render still di awal, tengah, akhir; periksa sendiri sebelum melapor.

**Koreksi (spesifik):**
> Scene 2, frame 60–120: layar diam 2 detik. Munculkan dua poin bergantian saat kata "browser" dan "Excel" diucapkan. Jangan ubah scene lain.

**Review:**
> Nilai MP4 ini sebagai reviewer yang belum pernah melihat prosesnya: keterbacaan di HP, dead air, safe zone, klaim tanpa sumber, konsistensi motion. Sebut nomor frame.

## 6. Cara memberi feedback yang efektif

Sebutkan scene + waktu + yang terlihat + yang diinginkan. "Kurang keren" membuat model menambah dekorasi; "headline harus memenuhi 80% lebar dan masuk dalam 8 frame" membuat hasil membaik.
