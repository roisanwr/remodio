# Diorama Style Guide — Stylized 3D/2.5D Paper-Cutout Aesthetic

Panduan visual & teknis yang diekstrak dari bedah frame-by-frame referensi `contohvideo1.mp4` (`@7snaat_time`, Surah Al-Fil).

---

## 1. Filosofi Visual ("Tabletop Paper & Wood Diorama")
Estetika ini sukses besar untuk AI-driven Blender karena **tidak mengejar fotorealisme yang mahal dan rawan artefak**, melainkan meniru **miniatur panggung kertas & kayu (*shadow-box diorama*)** yang:
- Geometri sederhana (*low-to-mid poly*, mudah dibuat 100% prosedural dengan `bmesh` / `bpy`).
- Siluet kuat dan mudah dibaca di layar HP (9:16).
- Terasa hangat, artistik, dan konsisten antar-shot.

---

## 2. Bedah 7 Elemen Pembentuk Dunia Diorama

### A. Ribbed Paper-Band Sky Dome (Langit Pita Kertas Berlapis)
Bukan *sky texture* biasa! Langit dibuat dari **8–12 pita lengkung horizontal** (silinder/busur besar di belakang panggung) yang bertumpuk dari cakrawala ke atas dengan sedikit offset kedalaman (radius mengecil atau mengembang sedikit) sehingga tiap pita menjatuhkan **bayangan tipis lembut** ke pita di bawahnya.
- **Efek visual**: Memberi kesan teater kertas buatan tangan sekaligus membuat area 15–32% teratas frame tenang untuk kartu ayat.
- **Animasi Mood**: Ubah warna Base Color pita langit lewat keyframe/driver sesuai babak cerita:
  - *Warm Desert Morning*: gradien krem-emas `#E8D7B7` (bawah) → `#C7B79E` (atas)
  - *Storm / Tension*: gradien abu-biru `#6C7E9E` (bawah) → `#374766` (atas)
  - *Golden Aftermath*: kembali hangat `#E6CCA0` → `#BDA889`

### B. Fluted Terracotta Cliffs (Tebing Kertas Bergaris Vertikal)
Tebing gunung dibuat dari rangkaian **bilah vertikal tipis** (seperti karton bergelombang / *corrugated flutes* atau poligon tinggi berprofil bergerigi di puncak) yang disusun 2–3 lapis kedalaman:
- Lapisan depan: Terakota tua `#7E4521` / `#8C4E27`
- Lapisan tengah: Cokelat oker `#A36634`
- Lapisan jauh: Piramida/bukit pasir rendah `#C9AE82` (terkena *aerial perspective* halus)

### C. Desert Ground, Kerb Road & Grass Tufts
- **Lantai pasir**: Plane lebar dengan *subtle noise displacement* (amplitudo rendah `0.05–0.12 m`), warna pasir hangat `#D8C29D` → `#C6AA7E`.
- **Jalan/Kerb Foreground**: Balok rendah memanjang diagonal (`#D1BA93`) untuk memberi garis arah (*leading line*) dan referensi paralaks saat kamera *dolly*.
- **Rumpun Rumput**: 5–9 helai segitiga tipis memanjang yang dikelompokkan seperti kipas (*star tuft*), warna zaitun tua `#4B582E` hingga `#6C743D`. Letakkan beberapa di *foreground* dekat lensa agar jadi *blur foreground framing* (DOF!).

### D. Minimalist Architecture (Ka'bah & Rumah Kubus)
- **Ka'bah**: Kubus rasio autentik (mis. `1.0 × 1.1 × 1.25` skala diorama), warna hitam arang matte `#1F1D1B` (**bukan** `#000000` agar tepi tetap terbaca!), pita kiswah emas `#D4A43A` di sepertiga atas, bingkai pintu emas tipis, dan aksen garis kaligrafi geometris.
- **Rumah Sekitar**: Kumpulan kubus warna krem pasir (`#D8C8A8`, `#CCB892`, `#BFA882`) dengan variasi tinggi & rotasi halus; pintu cukup berupa *inset* / kotak gelap `#3A2416` tanpa detail jendela rumit.
- **Pohon**:
  - *Akasia*: Batang ramping sedikit melengkung (`#5B3B22`) + tajuk berupa 1–2 cakram/payung pipih hijau zaitun (`#597531`).
  - *Kurma*: Batang melengkung beruas + 7–9 pelepah datar melengkung ke luar.

### E. Layered 2D-Slab Characters (Karakter Potongan Karton/Kayu)
Ini trik paling efisien untuk membuat karakter ekspresif tanpa *sculpting* berat:
- **Gajah**:
  - Dibangun dari **potongan siluet 2D yang di-extrude tipis** (`thickness = 0.08–0.14 m`, bevel halus `0.01 m`).
  - **Layering anti z-fighting**: Susun komponen di sumbu lebar (Y/X lokal) dengan jarak tegas:
    - Badan utama (`0.00 m`)
    - Kaki belakang (`±0.10 m`), kaki depan (`±0.13 m`) dengan **pivot di pinggul/bahu & lutut** sehingga mudah dianimasikan berjalan dan **berlutut/roboh**.
    - Telinga (`±0.14 m`), selimut pelana bermotif wajik permata (`±0.15 m`), gading (`±0.09 m`).
  - Warna tubuh: Abu batu matte `#7D8185` dengan serat kertas tipis.
  - Aksen *Jewel Tones* pelana: Merah marun + emas (`#A62424` / `#E0B042`) untuk gajah pemimpin (Abrahah); ungu royal (`#6C2E7B`) atau hijau zamrud (`#2A6E53`) untuk gajah lain.
  - *Howdah* (tandu kayu): Rangka kisi kayu cokelat `#6E4423` + payung/kanopi kubah merah-emas untuk raja.
- **Prajurit (Crowd Instancing)**:
  - Bentuk *peg-doll* geometris ultra-ringan: kepala bola cokelat tua (`#4E3321`), kopiah/helm pipih gelap (`#1E1A18`), tunik kerucut putih krem (`#E6DEC8`) + selempang merah (`#9E2A22`), tangan & kaki silinder tipis ber-pivot, perisai bundar kayu berlapis (`#7E5835` / `#A3794E`), tombak kayu tipis.
  - Gunakan **linked mesh data (`mesh.copy()` / instancing)** dengan variasi *phase offset* gerak jalan agar 100–250 prajurit tetap ringan dirender.
- **Burung Ababil**:
  - Siluet burung walet/layang-layang pipih: tubuh & sayap biru dongker/royal (`#1E3A6E`) + perut aksen oranye-terakota (`#C96428`).
  - Sayap kiri & kanan terpisah dengan pivot di pangkal badan → animasi kepakan pakai modifier/driver `sin(frame * speed + phase)`.
  - Batu *sijjil*: bola kecil tidak rata warna merah bata gelap (`#8A331C`) dengan sedikit *emission* hangat redup jika dramatis.

### F. Atmospheric Lighting & Volumetric Sunbeams
- **Key Light**: `SUN` light dengan angle cukup lebar (`4°–8°`) supaya bayangan terasa lembut seperti lampu studio miniatur, bukan bayangan tajam yang keras.
- **Fill / Ambient**: World light hangat redup atau `AREA` softbox besar dari atas-depan.
- **Volumetric Sunbeams** (pembuka & penutup di Ka'bah):
  - Cara ringan & aman untuk EEVEE maupun Cycles: buat **3–5 bidang transparan diagonal (light beam cards)** bergradien lembut (`Emission` + `Transparent BSDF` dicampur lewat `Gradient` + `Layer Weight/Fresnel`) di atas Ka'bah. Jauh lebih bersih, cepat, dan terkontrol daripada volume scatter penuh!
- **Shallow Depth of Field**:
  - *Miniature tilt-shift feel*: f-stop `1.8 – 2.8` untuk *low-angle / close-up* (membuat rumput depan & tebing belakang lembut blur), dan naikkan ke `5.6 – 8.0` untuk *overhead wide shot* agar pasukan & Ka'bah tetap terbaca tajam.

### G. Material Paper / Cardstock Procedural Recipe
Semua objek matte memakai resep shader yang sama (tersedia di `diorama_kit.make_paper_material()`):
- `Principled BSDF`: `Roughness = 0.84 – 0.94`, `Specular IOR Level = 0.15 – 0.25`, `Metallic = 0.0`.
- `Noise Texture` (Scale `80–180`, Detail `6`, Roughness `0.65`) → `Bump` (`Strength = 0.04 – 0.10`, `Distance = 0.005`) → Normal.
- Variasi warna mikro: `Noise Texture` (Scale `12–25`) → `ColorRamp` sempit → `Mix Color (Multiply, Factor 0.08)` ke Base Color supaya permukaan terasa seperti kertas karton asli, bukan plastik polos.

---

## 3. Palet Warna & Safe Area untuk Overlay Remotion

### Zona Aman Frame 9:16 (`1080×1920`)
- **0% – 14%**: Margin atas UI Reels/TikTok (kosong/langit).
- **15% – 31%**: **ZONA KARTU AYAT & TERJEMAHAN** — jaga agar langit/latar di area ini tenang, tidak bertabrakan dengan subjek utama.
- **32% – 82%**: **HERO STAGE** — tempat subjek utama (gajah, Ka'bah, prajurit, burung) beraksi.
- **83% – 100%**: Zona aman bawah (caption/UI Instagram/TikTok) — boleh berisi lantai pasir, kerb, atau rumput *foreground*.

### Palet Overlay Kartu Ayat
| Elemen | Hex / RGBA |
| :--- | :--- |
| Pill Terjemahan (background) | `rgba(38, 30, 24, 0.86)` |
| Teks Terjemahan | `#FFFFFF` |
| Kartu Ayat (parchment) | `#F5EFE0` |
| Bingkai Ganda & Ornamen Wajik | `#C59B4A` |
| Teks Arab — Belum Dibaca | `#B8A98E` |
| Teks Arab — Sedang Dibaca (Aktif) | `#C4821E` (emas menyala) |
| Teks Arab — Sudah Dibaca | `#2B2118` (charcoal/espresso) |
