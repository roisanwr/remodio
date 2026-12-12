---
name: oase-carousel
description: Panduan produksi carousel Instagram & Facebook Pondok IT Oase Ilmu menggunakan sistem resmi oasev2 (2 tema matang: Sky Juz Terang & Oase Pill Gelap, koleksi background bespoke editorial, dan standar tata letak bersih). Pakai setiap kali merancang, mengedit, menambah template background, atau merender carousel Oase Ilmu.
---

# Oase Carousel (`oasev2`) — Panduan & Pipeline Resmi

Sumber kebenaran brand & persona: `brands/oase/persona.md`.
Sumber kebenaran token `oasev2`: `src/design-system/brand-oasev2.ts`.

---

## 1. Identitas & Aturan Konten Pondok IT Oase Ilmu

- **Target audiens:** 70% Orang Tua / Wali + 30% Anak Muda, cross-post **IG (`@pondokitoaseilmu`) → Facebook**.
- **Santri:** Khusus **putra (ikhwan)** — jangan gunakan penyebutan santriwati/putri.
- **Karakter:** Mentor Tech-Islami yang santai, adem, dan berwibawa; pijakan Islam & teknologinya kuat; nuansa pesantren modern.
- **Pantangan:** Dilarang bahasa kasar atau gaul berlebihan (*gua/lu*, *anjir*, *bestie*, dll.), dilarang teks klise AI.
- **Tipografi:** **Poppins** (`500`, `600`, `700`, `800`) + **Amiri** (`400`, `700`) untuk ayat Al-Qur'an / kutipan teks Arab.
- **3 Pilar Konten:**
  1. **Agama** (Adab, Tahfidz, IT Syariah, Parenting Qur'ani, Muhasabah)
  2. **Teknologi** (Literasi Digital, AI, Klinik IT, Pengguna → Pencipta)
  3. **Marketing** (5 Pilar, Jadwal 24 Jam, Karya Santri, Pengajar, Ekosistem Digital, PSB)
- **Kontak resmi:** `oaseilmu.com` · `@pondokitoaseilmu` · `085175455334` · `infooaseilmu@gmail.com`.
- **Logo resmi (`public/brands/oase/`):** `logo-mark.png` (header kiri atas), `logo-horizontal.png` (slide penutup CTA).

---

## 2. Sistem 2 Tema Resmi `oasev2` (`src/design-system/brand-oasev2.ts`)

Sistem `oasev2` sengaja fokus pada **2 tema matang** (bukan 5 tema generik) agar art direction tetap tajam dan konsisten:

| Mode | Token | Karakter |
| :--- | :--- | :--- |
| **Terang** | `OASEV2_SKY_JUZ` | Kanvas biru langit pagi (`#E6F2FC`–`#F4F9FE`), teks navy pekat (`#0E1B3D`), penekanan Royal Cobalt (`#243894`), aksen *tangerine* (`#F79420`) hanya untuk tombol CTA & titik fokus mikro |
| **Gelap** | `OASEV2_OASE_PILL` | Kanvas biru royal malam berdimensi (`#0E1748`–`#233585`), teks putih bersih (`#FFFFFF`), penekanan emas-tangerine (`#FFA630`), dan kartu putih kontras tinggi (*inverted pill*) |

---

## 3. Aturan Disiplin Editorial (WAJIB)

1. **Skala tipografi besar & lega:** Kanvas `1080 × 1350`, padding `88 px`, headline `82–114 px` (`lineHeight: 1.06`, `letterSpacing: -0.035em`), body `32–42 px`. **Dilarang** teks mungil `< 21 px` untuk isi utama.
2. **Satu slide = satu fokus:** Jangan jejalkan 4–5 blok teks dalam 1 slide. Hindari rumus *eyebrow pill* + *CardBox* + *strip* bawah di setiap slide.
3. **Header & footer minimalis:** Header cukup `logo-mark.png` + nomor `01 / 08` tanpa kotak/pill ramai (pada mode gelap, `logo-mark.png` diletakkan di dalam pil putih bersih khas Oase Pill).
4. **Hargai subjek background foto:** Jika memakai pelat foto (masjid putih, Mushaf, sajadah, santri berdoa di kanan-bawah), jaga ruang negatif kiri-atas dan batasi `maxWidth` elemen bawah agar tidak menutupi subjek foto.
5. **Tanpa clipart SVG besar:** Gunakan ikon `lucide-react` di ukuran proporsional dalam badge lingkaran (`IconBadge`), bukan ilustrasi SVG garis tipis yang dibesarkan sebagai hero.
6. **Batch kecil saat menambah template baru:** Tambah maksimal **4 template *bespoke* per sesi**, selalu inspeksi visual contact sheet (`2×2` / `4×N` / `5×N`) sebelum lanjut.

---

## 4. Koleksi Template Background Bespoke

### A. Mode Terang — Sky Juz (`14 Template`, `src/carousel/oasev2/backgrounds.tsx`)
- **Vektor Editorial & Geometri Sakral:** `01 sky-oase-horizon`, `02 sky-swiss-circuit`, `05 sky-shamsa-rosette`, `06 sky-muqarnas-facets`
- **Foto & 3D Studio Bespoke (`public/brands/oasev2/backgrounds/`):** `03 photo-sunlit-mihrab`, `04 photo-sky-glass`, `07 photo-sunlit-mashrabiya`, `08 photo-minimal-study`, `09 photo-white-dome`, `10 photo-white-colonnade`, `11 photo-white-mosque-courtyard`, `12 photo-minimal-sajadah`, `13 photo-sunlit-quran`, `14 photo-dua-mosque`
- Render ulang katalog & PNG polos: `npm run carousel:oasev2:bg`
- Output: `konten/oasev2/carousel/_templates-sky-juz/{preview,polos}/` + `katalog-preview.png` & `katalog-polos.png`.

### B. Mode Gelap — Oase Pill (`12 Template`, `src/carousel/oasev2/backgrounds-dark.tsx`)
- **Vektor Editorial, Geometri Sakral, & Abstrak:** `01 dark-oase-horizon`, `02 dark-shamsa-relief`, `05 dark-swiss-circuit`, `06 dark-muqarnas-vault`, `09 dark-bauhaus-eclipse`, `10 dark-parametric-ribbon`, `11 dark-prism-shards`, `12 dark-louvre-slats`
- **Foto & 3D Studio Bespoke (`public/brands/oasev2/backgrounds-dark/`):** `03 photo-twilight-white-dome`, `04 photo-dark-cobalt-glass`, `07 photo-twilight-white-colonnade`, `08 photo-night-mushaf`
- Render ulang katalog & PNG polos: `npm run carousel:oasev2:darkbg`
- Output: `konten/oasev2/carousel/_templates-oase-pill/{preview,polos}/` + `katalog-preview.png` & `katalog-polos.png`.

---

## 5. Alur Produksi Carousel `oasev2`

1. **Susun naskah ringkas** (`konten/oasev2/carousel/<slug>/naskah.md`) dan pilih pasangan background `oasev2` yang selaras dengan emosi tiap slide (usahakan tidak mengulang background dalam 1 carousel).
2. **Tambahkan definisi carousel** di `src/carousel/oasev2/content.ts` (pakai 8 layout bersih dari `src/carousel/oasev2/Slide.tsx`: `cover`, `steps`, `stat`, `dalil`, `pair`, `reflection`, `checklist`, `cta`).
3. **Verifikasi kode:** `npm run typecheck` dan `npm run lint`.
4. **Render carousel:** `npm run carousel:oasev2 -- <ID>` (misal `npm run carousel:oasev2 -- O01`).
   - Output tersimpan di `konten/oasev2/carousel/<slug>/hasil/sky-juz/slide-N.png` + `preview-N-slide.png` + `caption.md`.
5. **Visual QA wajib:** Buka contact sheet `preview-N-slide.png` dan slide foto-hero dengan `read_file` untuk memastikan tidak ada teks bertabrakan dengan subjek foto, kontras tajam, dan proporsi rapi sebelum diserahkan ke user.
