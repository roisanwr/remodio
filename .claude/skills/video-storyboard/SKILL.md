---
name: video-storyboard
description: Mengubah naskah yang sudah disetujui menjadi videos/<slug>/storyboard.json (alur scene, jenis visual, cue kata, SFX, transisi) beserta still gaya untuk disetujui. Pakai setelah video-naskah, atau saat user minta mengubah alur, urutan, atau tampilan scene.
---

# video-storyboard

Masukan: `videos/<slug>/naskah.md` yang sudah disetujui.
Hasil: `videos/<slug>/storyboard.json` dan still untuk dilihat user.

Berhenti di akhir dan **tunggu persetujuan**. Contoh lengkap: `videos/kenapa-langit-biru/storyboard.json`.

## Bentuk file

```json
{
  "judul": "…",
  "aksen": "#ffc857",
  "suaraTts": { "seed": 7, "instruct": "female" },
  "scenes": [
    {
      "id": "alur-1",
      "visual": "alur",
      "ucap": "Pertama, pesanmu dipecah jadi potongan kecil.",
      "tulis": "opsional: ejaan untuk caption bila beda dari ucap",
      "layar": "Dipecah jadi potongan",
      "cue": ["pesanmu", "dipecah"],
      "sfx": "mouse-click",
      "transisi": "fade",
      "data": { "node": [{ "ikon": "pesan", "label": "Pesan" }, { "ikon": "potong", "label": "Potongan" }] }
    }
  ]
}
```

- `sfx`: `none` (default). Sekali di awal scene: `whoosh` atau `whip` (pindah bagian), `page-turn` (rangkuman, penutup),
  `shutter-modern` (menunjukkan contoh), `impact` (satu poin besar, sekali per video).
  Tiap butir muncul: `mouse-click`, `switch`. Jangan memakai bunyi yang sama di semua transisi.
- `transisi` (masuk ke scene): `fade` (default), `slide`, `zoom`, `cut`.
- `cue`: kata dari narasi (`tulis` bila ada, kalau tidak `ucap`), berurutan, satu per butir.
- Durasi tidak ditulis; dihitung dari audio.
- Schema dan daftar ikon resmi: `src/explainer/schema.ts`. Baca kalau ragu.

## Jenis visual dan isi `data`

| `visual` | Untuk | `data` (batas huruf) | Butir/cue |
|---|---|---|---|
| `hook-teks` | pembuka | `sorot` (kata di `layar`), `ikon?` | 1 |
| `angka-besar` | satu statistik | `angka`, `awalan?`, `akhiran?`, `desimal?`, `label` (60) | 1 |
| `analogi` | dua hal disandingkan | `kiri`/`kanan` {`ikon`, `label` (22)}, `penghubung?` (16) | 2 |
| `alur` | proses bertahap | `node` 2–4 × {`ikon`, `label` (24)} | per node |
| `banding` | A lawan B | `kiri`/`kanan` {`judul` (16), `isi` (48)}, `unggul?` | 2 |
| `daftar` | butir sejajar | `butir` 2–3 (34) | per butir |
| `garis-waktu` | urutan waktu | `titik` 2–4 × {`waktu` (12), `label` (34)} | per titik |
| `potongan` | kode, chat, UI | `jenis`, `judul?`, `baris` 1–5 (28) | per baris |
| `rangkuman` | yang diingat | `butir` 2–3 (34) | per butir |
| `cta` | penutup | `tombol` (22), `keterangan?` (60) | 1 |

## Aturan

- Scene pertama `hook-teks`, terakhir `cta`.
- `layar` maksimal 7 kata, dan **bukan salinan narasi**: judul yang bisa dipahami tanpa suara.
- Jenis visual yang sama tidak berurutan.
- Satu scene satu kalimat atau dua; suara per scene 2–6 detik.
- Cue pertama sebaiknya kata di awal kalimat, supaya layar tidak lama hanya berisi judul.
- Perubahan visual tiap ±2–3 detik.
- Visual harus **menunjukkan** isinya. Kalau semua scene jadi kartu teks, pikirkan ulang.
- Di `ucap`, eja angka, singkatan, dan simbol ("tiga puluh persen", bukan "30%"). Tulisan aslinya taruh di `tulis`.
- Angka dan klaim di `data` harus ada di `riset.md`.

Kalau tidak ada jenis visual yang cocok, usulkan komponen baru ke user dulu. Menambahnya berarti
mengubah `schema.ts`, `timing.ts` (`itemCount`), `visuals.tsx`, dan `gallery.ts`, lalu `npm run qa -- --galeri`.

## Periksa dan tunjukkan

```bash
npm run check -- <slug>
npm run qa -- <slug>
```

Sebelum ada suara, durasi masih perkiraan. Buka `videos/<slug>/out/qa/contact-sheet.png`, lihat sendiri,
perbaiki yang janggal, lalu kirim ke user bersama daftar singkat alurnya. Minta persetujuan.
Setelah disetujui, pakai skill `video-produksi`.
