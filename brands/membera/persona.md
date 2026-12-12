# Brand & Persona Guide — Membera

> **Sumber Kebenaran (SSOT)** untuk brainstorming, penulisan naskah, arahan visual, dan produksi video **Membera** di AI Video Engine.

---

## 1. Profil Produk
- **Nama Brand:** Membera
- **Kategori:** B2B SaaS — Ekosistem Manajemen Gym, Studio Kebugaran & Membership Multi-Tenant.
- **Nilai Utama (Core Value):** Mengubah operasional gym dari manual/ribet menjadi serba cepat, transparan, anti-bocor, dan tampil profesional dengan warna brand gym sendiri.
- **Paket Harga (Referensi Copywriting):**
  - **Starter (Rp 99rb/bln):** Maks. 1 cabang, 3 staf, 200 member. Cocok untuk gym lokal yang baru migrasi dari buku/Excel.
  - **Growth (Rp 499rb/bln):** Maks. 5 cabang, 15 staf, 2.000 member, Turnstile API, PT Booking, WA Gateway, **White-Label Branding**.
  - **Enterprise (Rp 1,499jt/bln):** 20+ cabang, staf tak terbatas, 10.000+ member, Smart Locker, Analitik Churn, Custom Domain penuh.

---

## 2. Target Audiens (Dual-Market)
Membera menyasar **dua segmen sekaligus** dalam satu ekosistem:
1. **Pemilik Gym Lokal / Studio Baru (1 Cabang):**
   - *Masalah:* Absensi masih buku/Excel, kartu fisik sering hilang, kuota PT sering salah hitung, takut mahal kalau pakai sistem digital.
   - *Pemicu beli:* Simpel, langsung jalan di HP/browser, mulai Rp 99rb/bulan.
2. **Pemilik Gym Menengah & Modern (Multi-Cabang / Punya Staf):**
   - *Masalah:* Pusing kontrol hak akses frontdesk & trainer, butuh pantau beberapa cabang, pengen aplikasi member pakai warna/branding gym sendiri.
   - *Pemicu beli:* Multi-cabang terpusat, kontrol akses staf granular, QR Check-in + FIFO otomatis, White-Label Branding.

---

## 3. Persona & Tone of Voice
- **Karakter Brand:** **Energik & Sporty** — lincah, to-the-point, optimis, dan terasa seperti partner bisnis yang ngerti ritme kerja lapangan di gym.
- **Sapaan:** **"Kamu"** (bukan Anda, bukan Kak/Gan).
- **Gaya Bahasa:** **Santai Profesional** — mengalir seperti obrolan sesama pebisnis modern, tetap tajam dan kredibel.
- **Karakter Narator (Voiceover / TTS):** Laki-laki, suara mantap, ramah, bertempo energik & jelas (tidak lambat/monoton).
- **Pantangan Copywriting (Do Not):**
  - Jangan pakai jargon teknis developer (*Multi-Tenant, PostgreSQL, RBAC, OKLCH, PWA Service Worker*) di video promo — terjemahkan ke manfaat nyata (*"bisa atur izin per staf"*, *"kartu QR langsung di HP tanpa ribet download"*).
  - Jangan terdengar seperti teks template AI klise (*"Di era digital yang serba cepat ini..."*, *"Tingkatkan bisnis Anda ke level selanjutnya"*).
  - Langsung masuk ke masalah nyata atau angka konkret di 3 detik pertama (*hook*).

---

## 4. Identitas Visual Video
- **Nuansa Dasar:** **Light Mode — Tech Klasik & Clean**
  - Latar bersih (`#F8FAFC` / `#FFFFFF`), grid arsitektural tipis, garis pemisah halus (*hairline borders*), ruang lega (*generous whitespace*).
- **Palet Warna (Selaras dengan Logo Membera):**
  - **Background:** `#F8FAFC` (Surface Card: `#FFFFFF`)
  - **Teks Utama:** `#0F172A` (Deep Slate)
  - **Teks Sekunder:** `#475569` (Slate Muted)
  - **Aksen Utama (Emerald):** `#059669`
  - **Aksen Energik (Mint / Teal Highlight):** `#10B981` & `#14B8A6`
  - **Deep Brand Teal (Wordmark):** `#0B6B5F`
- **Tipografi:**
  - Headline / Display: **Plus Jakarta Sans** (Bold / ExtraBold, tracking rapat)
  - Body / UI / Angka: **Geist** (atau fallback `Plus Jakarta Sans` / monospace untuk angka & badge)
- **Format Visual Utama:** **Sporty Editorial + Live UI Motion** (tanpa maskot kartun).
  - Bintang visual: tipografi kinetik tegas + miniatur komponen UI Membera (Virtual QR Pass, Check-in Scanner, Toggle Akses Staf, Switch Cabang, Angka Harga/Statistik).
  - Rasa sporty dibangun lewat **pacing animasi yang cepat & presisi** (`snappy` spring), bukan visual yang ramai.

---

## 5. Aset Resmi
- **Logo Mark (Icon Only):** `public/brands/membera/logo-mark.png` (untuk watermark, badge, transisi, ikon aplikasi)
- **Logo Full (Wordmark):** `public/brands/membera/logo-full.png` (untuk intro/outro & lockup CTA — gunakan di atas latar putih/terang)
- **Logo horizontal (mark + wordmark, transparan):** `public/brands/membera/logo-horizontal.png` (di latar terang/krem); `logo-horizontal-krem.png` (wordmark krem, di latar gelap)
- **Logo mark transparan (dipotong rapat):** `public/brands/membera/logo-mark-transparan.png`; **logo tumpuk:** `logo-stack.png`
- Sumber master: `D:\Obsidian\` (`logo-samping.png`, `logo fix1.png`, `logo-full.png`, file `.af` untuk edit)
- **Audio / TTS:** *(Menyusul — akan disambungkan ke engine TTS lokal GPU)*
