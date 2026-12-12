# 09 — Riset & Rekomendasi Palet Warna Membera (IG Feed, Reels, Video)

> Tanggal: 2026-12-09. Tool riset lokal (SearXNG) sedang mati, jadi riset memakai web search biasa + pengukuran langsung dari file logo.
> Status: **rekomendasi, menunggu persetujuan**. Belum ada file pipeline video yang diubah.

---

## 1. Ringkasan (baca ini dulu)

- Logo Membera itu **gradasi hijau-emerald → teal gelap**, dengan **wordmark hitam**. Hijau logo lebih terang & lebih "mint" dibanding palet di `brands/membera/persona.md` (yang masih tebakan, mis. `#059669`, `#0B6B5F`).
- Rekomendasi: **satu keluarga hijau-teal sebagai tulang punggung + satu aksen hangat (amber) + netral kehijauan**. Hijau saja untuk semuanya akan terasa datar dan tidak ada warna "pemicu aksi".
- Dua mode, satu identitas: **Dark Teal** (Reels/video/cover, tampil menonjol di feed) dan **Cream Light** (carousel edukasi, selaras dengan Identitas Visual video yang sudah disetujui = Light Mode). Keduanya memakai warna yang sama.
- Aturan emas: **proporsi 60-30-10** dan **teks selalu lolos kontras 4.5:1**. Hijau logo yang terang (`#029C6F`) hanya 3.5:1 terhadap putih, jadi **jangan dipakai sebagai warna teks kecil**.

---

## 2. Hasil ekstraksi warna dari logo (terukur dari file asli)

| Bagian logo | Hex terukur | Dipakai sebagai |
|---|---|---|
| Pita atas-kiri (paling terang) | `#0DD08E` | **Mint** — highlight energik |
| Tepi sangat terang kanan atas | ≈ `#00F5A0` | **Neon** — glow/aksen kecil saja |
| Badan pita tengah-kanan | `#029C6F` | **Emerald** — warna utama brand |
| Sisi tengah gelap | `#006D58` | **Forest** — teks/tombol di latar terang |
| Bayangan terdalam | `#014545` | **Deep Teal** — latar gelap |
| Wordmark "Membera" | ≈ `#000000` | Teks utama (di versi tema: Ink) |

Catatan: wordmark logo **hitam**, bukan teal. Baris "Deep Brand Teal (Wordmark) `#0B6B5F`" di persona.md tidak sesuai logo, perlu diperbarui (lihat bagian 7).

---

## 3. Temuan riset

| Temuan | Sumber | Dampak ke keputusan |
|---|---|---|
| Palet merek di fintech/SaaS umumnya: 1 hijau utama + netral + 1 aksen; Mintos menyarankan rasio **60-30-10** (netral : hijau brand : aksen) dan jangan terlalu banyak aksen. | [Mintos](https://brand.mintos.com/color) | Struktur palet & proporsi. |
| Emerald sering **gagal kontras sebagai teks di putih**; lebih aman sebagai permukaan/aksen, atau pakai latar gelap + hijau terang. | [Visily](https://www.visily.ai/?p=90967), [W3C WCAG 1.4.3](https://www.w3.org/wai/wcag22/understanding/contrast-minimum.html) | Dua aturan: hijau terang hanya untuk elemen besar/di latar gelap; teks di latar terang pakai Forest. |
| Aksen pelengkap untuk emerald: emas/amber atau pink-magenta; emas memberi kesan premium. Nilai hex "emerald" beda-beda antar sumber, jadi nilai harus diambil dari logo sendiri (sudah dilakukan). | [Piktochart](https://piktochart.com/blog/emerald-green-color-palette.md), [inspoai](https://www.inspoai.io/blogs/emerald-green-color-palette) | Pilih **amber** (hangat, kontras tinggi di latar gelap, cocok "energik & sporty"). |
| Hijau sudah berarti "sukses" di UI, jadi status sukses perlu dibedakan dari warna brand. | [inspoai](https://www.inspoai.io/blogs/emerald-green-color-palette) | Di mockup UI, notifikasi "berhasil" pakai Mint+ikon centang; error pakai merah terpisah (bagian 4). |
| Panduan Instagram: palet kecil **3-5 warna** (neutral terang, anchor gelap, warna utama, 1-2 aksen), tidak harus tampil semua di tiap post, tapi warna brand harus selalu hadir; cek ulang tahunan. | [ManyPixels](https://www.manypixels.co/blog/social-media-design/instagram-color), [Later](https://later.com/blog/instagram-aesthetic/), [Slate](https://slateteams.com/blog/branding-instagram-guide) | Maks. 5 warna inti + netral; sistem "satu aksen per post". |
| Feed yang paletnya jauh berbeda dari website/kanal lain membingungkan dan merusak kepercayaan. | [Noble Desktop](https://blog.nobledesktop.com/visual-consistency-instagram) | Pakai token yang sama di IG, video, dan produk. |
| Kontras: WCAG minimal **4.5:1** teks biasa, **3:1** teks besar; yang menentukan adalah *luminance*, bukan hue. Untuk latar yang berubah (video), gelapkan latar di belakang teks atau beri outline. | [W3C WCAG 1.4.3](https://www.w3.org/wai/wcag22/understanding/contrast-minimum.html) | Caption video pakai plat gelap/stroke. |
| Psikologi hijau & kepercayaan: riset akademik fokus pada *green trust* untuk klaim lingkungan; **tidak ada** sumber kuat soal "hijau = percaya" untuk SaaS. | [Frontiers 2025](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2025.1599472/full) | Saya **tidak** menjadikan "psikologi warna" sebagai dasar keputusan. Dasarnya: logo, kontras, konsistensi. |

**Keterbatasan jujur:** klaim vendor seperti "palet konsisten naikkan engagement 25-33%" tidak punya sumber terverifikasi; saya tidak memakainya. Hasil pencarian untuk fintech juga ringkasan blog, bukan studi. Rekomendasi ini kuat di sisi *kecocokan logo* dan *keterbacaan*, bukan klaim performa. Cara ukur performa ada di bagian 6.

---

## 4. Palet rekomendasi

### Warna inti (5)

| Nama | Hex | Peran |
|---|---|---|
| **Deep Teal** | `#014545` | Latar gelap utama (cover, Reels, outro) |
| **Emerald** | `#029C6F` | Warna brand: bentuk besar, tombol, ilustrasi |
| **Mint** | `#0DD08E` | Highlight, angka penting, teks di latar gelap |
| **Amber** (aksen) | `#F5B83D` | **Satu** titik fokus per slide: CTA, harga, angka kunci |
| **Cream** | `#F7F3E8` | Latar terang (krem hangat, bukan putih murni) |

### Pendukung

| Nama | Hex | Peran |
|---|---|---|
| Forest | `#006D58` | Teks aksen & tombol di latar terang |
| Ink | `#06201E` | Teks utama di latar terang, latar gelap terdalam |
| White | `#FFFFFF` | Kartu, teks di latar gelap |
| Neon | `#00F5A0` | Glow/partikel saja, jangan untuk teks |
| Slate teks sekunder | `#55645F` | Teks sekunder di latar terang |
| Alert (hanya di mockup UI) | `#E5484D` | Error/peringatan, jangan jadi warna brand |

### Pasangan teks yang aman (kontras terukur)

| Teks | Latar | Rasio | Hasil |
|---|---|---|---|
| White | Deep Teal | 10.83 | ✅ AAA |
| Mint | Deep Teal | 5.38 | ✅ AA |
| Amber | Deep Teal | 6.09 | ✅ AA |
| Amber | Ink | 9.57 | ✅ AAA |
| Neon | Ink | 11.81 | ✅ (hanya aksen) |
| Ink | Cream | 15.36 | ✅ AAA |
| Forest | Cream | 5.69 | ✅ AA |
| White | Forest | 6.31 | ✅ AA |
| Ink | Emerald | 4.86 | ✅ AA (teks di atas tombol emerald = **Ink**) |
| White | Emerald | 3.51 | ⚠️ hanya teks besar ≥ 24px tebal |
| Emerald | Cream | ≈3.1 | ⚠️ jangan untuk teks; hanya bentuk/ikon besar |
| **Amber** | **Cream** | **1.6** | ❌ **jangan jadi teks/garis di krem.** Amber hanya sebagai isian (chip/tombol) dengan teks Ink (9.57) |
| Slate (teks sekunder) | Cream | 5.61 | ✅ AA |
| Cream | Ink | 15.36 | ✅ teks utama mode gelap |
| Cream | Deep Teal | 9.77 | ✅ AAA |

### Proporsi 60-30-10

- **Mode gelap:** 60% Deep Teal/Ink, 30% Emerald/Mint/White, 10% Amber.
- **Mode terang:** 60% Cream/White, 30% Emerald/Forest/Ink, 10% Amber.
- Gradasi brand (meniru logo): `linear-gradient(135deg, #0DD08E 0%, #029C6F 45%, #014545 100%)`. Pakai sebagai latar cover/transisi, jangan di belakang teks panjang.

---

## 5. Cara menerapkan

### 5.1 Instagram feed (grid)

1. **Pola selang-seling:** cover Reels/post = **gelap** (Deep Teal) dan carousel edukasi = **terang** (Cream), selang-seling agar grid terasa hidup tapi tetap satu keluarga.
2. **Satu aksen amber per slide**, tidak lebih. Fungsinya mengarahkan mata (angka harga, kata kunci, tombol "Coba gratis").
3. **Logo mark** kecil di pojok (watermark) di setiap slide; **logo full** hanya di slide pertama/terakhir dan di atas latar putih/Cream (wordmark hitam).
4. Jaga area aman: IG memotong grid jadi 3:4 / 1:1, jadi taruh teks utama di tengah.
5. Highlight story: ikon bulat berlatar Deep Teal + logo mark Mint, satu desain, hanya ganti glyph.
6. Foto gym/orang: beri *color grade* ringan ke arah teal (bayangan) agar menyatu dengan palet.

### 5.2 Carousel / template (Canva atau Figma)

- Buat **Brand Kit** dengan 5 warna inti + font Plus Jakarta Sans (heading) & Geist (body), sesuai persona.md.
- Aturan teks: judul 48-72px ExtraBold, isi ≥ 28px (supaya terbaca di HP). Judul di latar terang pakai **Ink**, kata kunci pakai **Forest** (bukan Emerald).

### 5.3 Video / Reels (pipeline Remotion di repo ini)

Saat ini `src/explainer/theme.ts` memakai palet biru-navy generik (`#0b0f1a`, aksen `#4a6cff`, `#ffc857`), **belum** warna Membera. Langkah penerapan (belum saya jalankan, menunggu OK):

1. Tambah token di `src/design-system/brand-membera.ts` (sudah saya siapkan, lihat bagian 8).
2. Ganti `COLORS` di `src/explainer/theme.ts` dengan token itu (varian gelap untuk Reels). Tambah tema terang bila persona.md Light Mode dipertahankan.
3. Ganti glow `#4a6cff30` di `src/explainer/ui.tsx` jadi `rgba` Mint rendah; default highlight di `schema.ts` (`#ffc857`) jadi Amber `#F5B83D`.
4. **Caption:** teks White di atas plat Ink opacity 70% atau stroke gelap, supaya lolos kontras di atas footage yang berubah.
5. Jalankan alur wajib dari AGENTS.md: `npm run typecheck`, `npm run qa:stills`, lihat PNG, baru render.

### 5.4 Konsistensi lintas kanal

- Satu sumber kebenaran: file token (bagian 8). IG, video, dan landing page mengambil hex dari sana.
- Aplikasi Membera punya fitur *white-label* (warna gym sendiri). Konten promo **jangan** mengikuti warna gym tertentu; tetap palet Membera.

---

## 6. Cara menguji (karena tidak ada bukti performa dari riset)

- Posting 4-6 minggu dengan palet baru, bandingkan **saves, shares, dan profile visit** (bukan like) per jenis template via IG Insights.
- A/B ringan: cover gelap vs. cover terang untuk topik yang sama.
- Evaluasi ulang palet tiap 12 bulan (saran panduan IG).

---

## 7. Hal yang perlu diputuskan / diperbarui

1. **Setujui palet bagian 4**, terutama pilihan aksen **Amber** (alternatif: Coral `#FF7A59` bila ingin lebih "sporty" dan agresif; ceritanya saya sarankan Amber karena lebih aman di kontras dan terasa premium).
2. Perbarui `brands/membera/persona.md` bagian 4: ganti hex tebakan dengan nilai terukur, dan koreksi "wordmark teal" menjadi "wordmark hitam".
3. Konfirmasi apakah video tetap **Light Mode** (sesuai persona.md) atau beralih ke **gelap** untuk Reels (rekomendasi saya: gelap untuk Reels karena menonjol saat scroll, terang untuk carousel).

---

## 8. Token kode

Tersedia di [src/design-system/brand-membera.ts](../../src/design-system/brand-membera.ts).


---

## 9. Pembaruan: versi terang krem + versi gelap (keputusan 2026-12-09)

Keputusan: **sekarang pakai versi terang dulu, tapi dua mode dibuat, nanti dites keduanya.** Latar terang diganti dari putih murni jadi **krem hangat**.

**Kenapa krem cocok:** hijau emerald/teal bersebelahan dengan krem terasa hangat, organik, dan lebih "premium" dibanding putih biru-dingin; amber juga lebih menyatu. Krem tetap terang dan lolos kontras (Ink di Cream 15.36:1). Pilihan saya: `#F7F3E8` (krem tipis, cukup hangat tapi tidak menguning). Kalau terasa terlalu kuning di layar HP, geser ke `#F5F2EA`.

| Peran | Terang (utama) | Gelap |
|---|---|---|
| Latar | Cream `#F7F3E8` | Ink `#06201E` |
| Kartu/permukaan | `#FFFDF7` (putih hangat) | Deep Teal `#014545` |
| Garis halus | `#E6DFCB` | `#0F5C58` |
| Teks utama | Ink `#06201E` | Cream `#F7F3E8` |
| Teks sekunder | Slate `#55645F` | `#A9CFC4` |
| Aksen teks/ikon | Forest `#006D58` | Mint `#0DD08E` |
| Bentuk brand besar | Emerald `#029C6F` | Emerald / gradasi logo |
| Highlight | Amber `#F5B83D` **sebagai isian** + teks Ink | Amber sebagai teks/isian |
| Teks amber di krem (jika terpaksa) | Amber tua `#8A5A00` (5.35:1) | n/a |

Kunci keluarga: **teks mode gelap memakai krem yang sama** dengan latar mode terang, jadi dua mode terasa satu brand, bukan dua desain berbeda.

**Aturan pakai:**
- Carousel edukasi & video penjelasan: terang. Cover Reels/hook/outro: gelap. Setelah 4-6 minggu bandingkan saves/shares (bagian 6).
- Di mode terang, amber **bukan teks**. Pakai sebagai chip/tombol isian, atau garis bawah tebal di bawah kata kunci.
- Logo full (wordmark hitam) aman di krem dan putih hangat. Di mode gelap pakai logo mark saja, atau versi wordmark krem/putih bila nanti dibuat.

Token: `MEMBERA_LIGHT` dan `MEMBERA_DARK` di [src/design-system/brand-membera.ts](../../src/design-system/brand-membera.ts).
