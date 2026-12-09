# 04 — Desain visual dan motion (pembeda hasil biasa vs bagus)

Kode yang valid belum tentu video yang bagus. Bagian ini adalah craft.

## 1. Berpikir video, bukan halaman web

Skill resmi (`remotion-create/video-layout.md`): *tentukan satu hal yang harus dilihat pertama di tiap scene*, jangan tambah elemen redundan, dan untuk lebar 1080 px:

- Headline utama **≥ 84 px**
- Teks pendukung penting **≥ 44 px**
- Konten kunci ≥ 80 px dari sisi, ≥ 100 px dari atas/bawah

Cara cek: di HP kecil, `ukuran terlihat (pt) ≈ px kanvas / 3`. Teks 16 px = ±5 pt, praktis tak terbaca.

| Peran (9:16, 1080×1920) | Ukuran kerja | Lantai absolut |
|---|---|---|
| Angka hero / harga | 180–320 px | 140 |
| Headline | 90–130 px | 84 |
| Caption | 56–72 px | 48 |
| Pendukung | 44–52 px | 38 |
| Label/eyebrow (opsional) | 32–36 px | 28 |

Lantai diambil dari skill resmi, [remotion-qa](https://github.com/GroMarketing/remotion-qa) (hero 74, body 38, eyebrow 24), dan aturan Q11 video-shotcraft (yang harus dibaca ≥3–5% tinggi frame). Kolom "ukuran kerja" adalah sintesis saya.

Aturan dua keadaan (video-shotcraft Q11): teks itu **dibaca** (besar dan kontras) atau **tekstur** (jelas samar). Tidak ada "kecil tapi berharap dibaca".

UI produk jangan direplika 1:1. Perbesar dan potong: tampilkan **satu** elemen UI yang membuktikan klaim, 2–3× ukuran aslinya.

## 2. Safe zone 9:16

Tidak ditemukan dokumen resmi platform yang memberi angka piksel pasti; sumber pihak ketiga berbeda-beda. Angka konservatif gabungan Reels + Shorts dari remotion-qa (`reels-union`):

**atas 220 · bawah 360 · kiri 60 · kanan 180** (kanvas 1080×1920)

Verifikasi dengan Element resmi **Social Safe Zones** dan pratinjau unggah di aplikasi.

Safe zone adalah batas teks penting, bukan batas desain: background, foto, dan bentuk harus **full-bleed**.

## 3. Komposisi

- Isi kanvas. Konten yang mengambang kecil di tengah dengan area kosong besar terasa seperti slide.
- Satu fokus per shot. Hierarki dari ukuran dan kontras, bukan dari banyaknya kartu.
- Variasikan layout antar scene (full-bleed tipografi → close-up UI → angka raksasa → footage). Pola "badge + headline + kartu" berulang adalah ciri template AI.
- Beri kedalaman: layer depan/tengah/belakang, gerak kamera halus (push-in 1.00 → 1.06), bayangan konsisten satu arah.

## 4. Motion

**Satu brand satu "suara gerak".** Tentukan token: durasi masuk, easing, overshoot, stagger, jenis transisi.

Preset dari pipeline video-shotcraft (heuristik praktisi, 30 fps):

| Karakter | Durasi | Easing masuk | Overshoot |
|---|---|---|---|
| B2B / terpercaya | ~21 f | `bezier(0,0,0.2,1)` | tidak ada |
| **Sporty / bold** (cocok Membera) | ~18 f | `bezier(0.16,1,0.3,1)` | 1.12 |
| Premium | ~48 f | `bezier(0.4,0,0.6,1)` | ≤1.02 |
| Playful | ~27 f | `bezier(0.34,1.56,0.64,1)` | 1.08 |

Prinsip:
- Jangan linear untuk gerak posisi/skala.
- Masuk menggerakkan 2–3 properti sekaligus (posisi + opacity + sedikit skala/blur).
- Keluar ada, dan lebih cepat daripada masuk.
- Stagger tidak seragam; kelompok besar makin cepat lalu berhenti.
- Kecepatan terasa dari **akselerasi**, bukan dari gerak cepat yang rata.
- Selalu ada sesuatu yang bergerak halus selama hold (drift, push-in), kecuali saat sengaja berhenti.
- Transisi bervariasi tapi terbatas (2–3 jenis). Lebih baik transisi yang bermakna (match cut: kartu harga membesar menjadi scene berikutnya) daripada `slide` di semua potongan.
- Tanpa camera shake di video UI terang. Kilap/glow maksimal sekali untuk elemen utama.

## 5. Pacing

- Hook: pesan inti terlihat sejak **frame 0** (frame pertama juga menjadi thumbnail otomatis). TikTok: proposisi dalam 3 detik pertama, hook diprioritaskan dalam 6 detik pertama ([TikTok Ads](https://ads.tiktok.com/resources/help/article/creative-best-practices)).
- Perubahan visual berarti tiap ±1,5–3 detik di short-form (heuristik).
- Setelah informasi penting mendarat, beri jeda diam ±0,5–1 detik. Brand/logo hold ≥1 detik.
- Tetapi diam setelah penonton selesai membaca = *dead air*. Rumus remotion-qa: `detik baca = karakter baris terpanjang / 15 + 0,4 × baris tambahan + 1`.
- Kalau ada dead air, **sebar kemunculan elemen** sepanjang narasi, jangan hanya memotong durasi.

## 6. Aset

Hasil terbaik datang dari aset nyata:

| Aset | Cara dapat |
|---|---|
| Screenshot / rekaman produk asli, 2–4× resolusi tampil | Playwright / browser pada app dengan data dummy |
| Logo vektor (SVG) atau PNG transparan | Minta dari desainer |
| Footage / foto lingkungan | Rekam sendiri (paling kuat) atau stok berlisensi |
| Ikon | `lucide-react` (sudah ada) |
| 3D / ilustrasi | Blender, Lottie, Rive bila perlu |

video-shotcraft: kalau menampilkan halaman produk yang memang ada, **pakai tangkapan asli**; UI buatan tangan hanya untuk adegan abstrak dan kualitasnya harus setara.

## 7. Ciri "AI slop" yang dihindari

- Gradien/glow dekoratif tanpa fungsi, grid latar di semua scene.
- Setiap scene: badge pil + headline + 2–3 kartu rounded.
- Semua elemen fade + naik dengan timing sama.
- Teks narasi lengkap ditempel sebagai subtitle statis.
- QR/dashboard/kursor palsu yang terlihat palsu.
- Angka dan klaim karangan.
- Copy generik ("tingkatkan bisnis Anda").
