# Katalog Style & Menu Fitur Video (`Blender 5.3 + Remotion`)

Panduan *mix-and-match* untuk merancang **signature style** kamu sendiri menggunakan setup yang sudah siap di PC ini (**Blender 5.3.1 + RTX 5060 Ti + 23 Blender Skills + Remotion 4 + Pango/HarfBuzz + VoiceStudio**).

Anggap dokumen ini seperti **buku menu sutradara**: kamu bebas memilih 1 gaya utama atau mencampur "tuas" dari beberapa gaya berbeda untuk menciptakan ciri khas visual yang belum dipakai orang lain.

---

## 1. Peta 6 Archetype Style Visual Utama

| # | Archetype Style | Rasa Visual | Engine & Est. Render (Reel 30 dtk @ RTX 5060 Ti) | Paling Cocok Untuk |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **2D Editorial / Motion UI** *(ala `contohvideo.mp4` & `contohvideo2.mp4`)* | Bersih, modern, vektor flat / infografis, fokus ke analogi & poin | **Remotion 4** (~15–30 detik) | Hadis/hikmah analogi, tadabbur poin-per-poin, explainer edukasi |
| **2** | **2.5D Pop-Up Book / Paper-Cutout** *(ala `@7snaat_time`)* | Karakter pipih seperti wayang/kertas bertumpuk di panggung 3D, warna hangat | **Blender EEVEE** (~2–3 menit) | Kisah Al-Qur'an & Sirah yang puitis, lembut, *side-profile storytelling* |
| **3** | **3D Tabletop Wooden / Cardboard Diorama** *(ala hasil render kita barusan)* | Miniatur kayu/karton tebal, bervolume, kuat untuk kamera 360° & *crane/orbit* | **Blender EEVEE** (~3–4 menit) | Kisah epik berskala besar (pasukan, kota, perjalanan, sejarah) |
| **4** | **Claymation / Stop-Motion Miniature** | Seperti tanah liat / plastisin buatan tangan, tepi membulat lembut, *frame* agak patah-patah (12 fps) | **Blender Cycles OptiX** (~6–12 menit) | Konten hangat, ramah keluarga, storytelling unik yang sangat *scroll-stopper* |
| **5** | **Ink / Watercolor 3D (Toon + Grease Pencil Line Art)** | Objek 3D tapi tampil seperti ilustrasi buku gambar / komik / anime dengan garis tinta hitam | **Blender EEVEE + Line Art** (~3–5 menit) | Kisah dramatis, *graphic novel feel*, konten refleksi estetik |
| **6** | **Cinematic Miniature / Atmospheric Low-Poly** | Pencahayaan dramatis (malam lentera, kabut, hujan, cahaya volumetrik), bayangan *global illumination* | **Blender Cycles OptiX** (~8–15 menit) | Konten kontemplatif/emosional, doa malam, sejarah peradaban |

---

## 2. Menu 8 "Tuas" Fitur yang Bisa Kamu Mix & Match

Kamu bisa memilih satu opsi di tiap tuas di bawah ini untuk meracik gaya baru:

### Tuas 1 — Geometri & Ketebalan Objek
- **`2D Pure Vector / UI`** — SVG, kartu, *gauge*, *stepper*, ilustrasi datar (Remotion).
- **`2.5D Thin Cutout`** — Siluet 2D melengkung halus (kurva Bezier/SVG) di-extrude super tipis (`0.04–0.10 m`), disusun berlapis.
- **`3D Chunky Toy / Wood`** — Bentuk geometris tebal dengan *bevel* tegas seperti mainan kayu/diorama meja.
- **`Soft Rounded Clay`** — Sudut membulat (*Subdivision Surface* + sedikit *sculpt displacement* sidik jari/ketidaksempurnaan organik).
- **`Procedural Crowd / Nature`** — Scattering ratusan pohon, rumput, batu, atau pasukan secara ringan via instancing / Geometry Nodes.

### Tuas 2 — Material & Tekstur Permukaan
- **`Matte Paper / Cardstock`** — Kasar lembut (*roughness* `0.88–0.94`), serat noise mikro, warna pastel/bumi.
- **`Warm Wood & Felt`** — Serat kayu hangat + kain flanel/wol lembut (*sheen* halus) untuk baju/pelana karakter.
- **`Soft Clay / Plasticine`** — Sedikit *Subsurface Scattering* (cahaya menembus tipis di pinggir) + tekstur sidik jari halus.
- **`Flat / Toon (Cel-Shaded)`** — Bayangan 2–3 tingkat warna tegas (seperti kartun/ilustrasi 2D di ruang 3D).
- **`Ink Outline (Grease Pencil Line Art)`** — Menambahkan garis tepi tinta hitam/cokelat tua otomatis di sekeliling objek 3D!
- **`Ceramic & Brushed Gold`** — Permukaan porselen semi-kilap dipadu aksen emas metalik (elegan & premium).

### Tuas 3 — Render Engine & Warna
- **`BLENDER_EEVEE`** — Super cepat (~0,3 dtk/frame @ 1080p), tajam, sangat cocok untuk *paper-cutout*, *toon*, *wood diorama*, dan iterasi cepat.
- **`CYCLES (OptiX RTX 5060 Ti)`** — Pantulan cahaya global (*bounce light*) nyata, bayangan lembut alami, kabut volumetrik asli, sangat kuat untuk *claymation* dan *night/mood shots*.
- **`Color Management`**:
  - `AgX - Base Contrast` (lembut, editorial)
  - `AgX - Medium High Contrast` (hangat, sinematik, warna pop)
  - `Khronos PBR Neutral` (warna akurat tanpa pergeseran tone, cocok untuk UI/produk)

### Tuas 4 — Pencahayaan, Waktu & Atmosfer
- **`Golden Desert Sun`** — Matahari hangat + *diagonal sunbeam cards* (berkas sinar lembut).
- **`Mood Shift (Dynamic)`** — Langit & cahaya berubah di tengah video (mis. cerah → badai biru → emas tenang).
- **`Night & Warm Lanterns`** — Langit malam biru tua berbintang + cahaya lentera/api unggun/obor oranye hangat (kontras *teal & orange*).
- **`Studio Tabletop Softbox`** — Seperti miniatur difoto di atas meja studio dengan *cyclorama* polos dan bayangan lembut.
- **`Mist / Height Fog`** — Kabut tipis di kejauhan untuk memisahkan *foreground*, subjek utama, dan gunung/latar belakang.

### Tuas 5 — Efek Alam & Partikel
- **Langit**: *Ribbed Paper Sky* (pita kertas berlapis), *Layered Paper Clouds* (awan potongan kertas mengambang), atau *Starry Night Sky*.
- **Cuaca & FX**: Hujan + riak genangan, salju lembut, debu/jerami emas melayang, bara api (*embers*), asap kartun (*stylized puffs*), gelombang air laut.

### Tuas 6 — Kamera, Gerakan & Ritme (4-Node Cinema Rig)
- **Pergerakan Halus**:
  - `Whip-Push` (maju cepat lalu mengerem halus — cocok untuk *hook* 2 detik pertama)
  - `Low-Angle Hero` (kamera rendah dekat lantai supaya subjek tampak raksasa)
  - `Side-Profile Track` (mengikuti karakter dari samping seperti panggung teater)
  - `Overhead Crane / Arc-Orbit` (naik melengkung memperlihatkan skala dunia)
  - `Tilt-Shift Miniature` (*shallow DOF* `f/1.8–2.4` + *foreground blur* agar terasa seperti miniatur kecil)
- **Rasa Organik & Getaran**:
  - `Handheld Breathing` (ayunan mikro alami agar *shot* pelan terasa hidup)
  - `Physics Impact Shake` (`footstep`, `kneel`, `collapse`, `stone_impact`, `chaos_rumble`) — hentakan gravitasi ke bawah + rotasi *roll* meluruh alami!
- **Gaya Frame Rate (Rahasia Unik!)**:
  - **`Smooth 30 fps`** — Mulus modern.
  - **`Stop-Motion Stepped (12 fps / "on twos")`** — Kamera tetap 30 fps mulus, tapi animasi karakter di-step tiap 2–3 frame → langsung terasa seperti **film stop-motion / Spider-Verse / Lego Movie**!

### Tuas 7 — Overlay Teks, Ayat & Tipografi (Post-Production)
- **`Parchment Gold Karaoke`** — Kartu krem bingkai emas ganda + roset nomor ayat + *highlight* 3 warna per kata (HarfBuzz RTL sempurna).
- **`Minimalist White Card`** — Kartu putih *soft-shadow* + *progress stepper* di atas (ala `contohvideo2.mp4`).
- **`Dark Glass Pill`** — Kapsul gelap transparan modern, minimalis tanpa bingkai ornamen.
- **`Cinematic Subtitle Only`** — Tanpa kartu, hanya teks bersih dengan *subtle shadow* di sepertiga atas/bawah agar visual 3D mendominasi 90% layar.

### Tuas 8 — Audio & Sound Design
- **Tilawah + Foley Murni (tanpa musik)** — Suara alam (angin, langkah, burung, ombak, hujan) di-*duck* lembut di bawah bacaan.
- **Voiceover Storytelling (Indonesia/Inggris) + Foley** — Seperti `contohvideo.mp4` (bisa pakai VoiceStudio lokal).
- **VO + Ambient/BGM Tipis + Auto-Ducking** — Untuk explainer umum/non-tilawah.

---

## 3. 5 Contoh "Resep Kombinasi" Siap Eksperimen

Kalau mau langsung coba arah baru selain rekreasi Surah Al-Fil tadi, ini 5 resep yang langsung beda karakter:

1. **"Stop-Motion Claymation Islami"**
   - *Geometri*: `Soft Rounded Clay` + *Material*: `Soft Clay + Felt` + *Engine*: `Cycles OptiX` + *Gerak*: **Karakter stepped 12 fps, kamera smooth 30 fps** + *Lighting*: `Studio Tabletop Softbox` + *Overlay*: `Minimalist Cream Pill`.
2. **"Buku Cerita Tinta & Cat Air (Graphic Novel 3D)"**
   - *Geometri*: `2.5D Thin Cutout` + *Material*: `Toon/Flat + Grease Pencil Ink Outline` + *Engine*: `EEVEE` + *Lighting*: `Golden Hour` + *Overlay*: `Parchment Karaoke`.
3. **"Lentera Malam Kontemplatif"**
   - *Geometri*: `3D Tabletop Diorama` + *Material*: `Matte Paper + Warm Wood` + *Lighting*: `Night Moonlight + Warm Lanterns + Height Fog` + *FX*: `Floating Embers/Dust` + *Engine*: `Cycles OptiX`.
4. **"Hybrid 3D Miniatur + Infografis Modern"** *(gabungan Video 1 + Video 3!)*
   - *Visual*: 1 miniatur objek 3D elegan berputar pelan di tengah (*Cycles/EEVEE* dengan *cyclorama* krem/putih bersih) + *Overlay*: *Progress stepper*, label poin, dan *gauge/checklist* dari Remotion!
5. **"2.5D Pop-Up Wayang Kertas Ultra-Clean"** *(mendekati `@7snaat_time` tapi lebih halus)*
   - *Geometri*: `2.5D Thin Cutout` ber-kurva Bezier mulus + *Material*: `Matte Paper` + *Langit*: `Ribbed Sky + Layered Clouds` + *Kamera*: `Side-Profile + Low-Angle Peek`.

---

## 4. Template "Style Brief" (Tinggal Copas & Isi Saat Mau Eksperimen)

Kapan pun kamu nemu inspirasi atau mau ngetes style baru (cukup 1 *shot* tes 5 detik dulu biar cepat!), cukup kirim template singkat ini:

```text
Topik / Adegan Tes : (mis. "Nabi Yunus di kapal saat badai malam" / "Hadis jarum & laut")
Archetype / Resep  : (mis. "Stop-Motion Claymation" atau campuran custom)
Geometri & Material: (mis. 2.5D tipis / 3D chunky / clay + ink outline)
Mood & Pencahayaan : (mis. malam badai + lentera hangat / pagi gurun + sunbeams)
Kamera & Gerak     : (mis. low-angle + handheld + ombak bergoyang + stepped 12fps)
Overlay Teks       : (mis. kartu perkamen karaoke / pill minimalis / tanpa teks dulu)
Engine             : (EEVEE cepat / Cycles OptiX sinematik)
```

---

## 5. Mode 1000% Power — Fitur "Rahasia" Blender 5.3 di PC Kamu

Ini adalah fitur-fitur canggih bawaan **Blender 5.1–5.3** (terverifikasi dari dokumentasi resmi `developer.blender.org`) yang jarang dipakai pemula, tapi bisa bikin video pendekmu naik kelas jauh di atas rata-rata konten Reels:

### 1. Painterly / Studio Ghibli / Arcane Look via **Kuwahara Compositor Filter**
- Cukup tambahkan node **Anisotropic Kuwahara** di **GPU Compositor** Blender 5.x → render 3D apa pun (bahkan model *low-poly* sederhana!) otomatis berubah menjadi **lukisan kuas cat minyak / gouache / watercolor** yang hidup!
- Bisa digabung dengan **Glare (Bloom/Fog Glow)** untuk cahaya emas/lentera yang berpendar, **Vignette**, dan **Film Grain** organik langsung saat render (tanpa perlu After Effects).

### 2. **Shader `Raycast` Node** (Baru di Blender 5.1+ — Cycles & EEVEE!)
- Material bisa "menembakkan sinar" ke geometri sekitarnya untuk membuat efek NPR pro:
  - **In-Shader Line Rendering** (garis ilustrasi komik/manga langsung dari shader).
  - **X-Ray / Cutaway Effect** (tembus pandang arsitektur/anatomi untuk explainer edukasi!).
  - **Contact Wear & Proximity Glow** (bagian objek yang dekat dengan lantai/api otomatis berdebu, basah, atau berpendar).

### 3. **Grease Pencil v3 `Line Art` + Boiling Line (Gaya Buku Gambar / Manga)**
- Menambahkan garis tinta otomatis di tepi siluet & lipatan objek 3D, plus modifier **Noise** ber-step setiap 2–3 frame (*boiling line*) sehingga seluruh adegan 3D terasa seperti **digambar tangan dengan pena tinta frame-by-frame**!
- Di Blender 5.2+, *depth* Grease Pencil sudah terintegrasi penuh dengan *Compositor Depth Pass* di EEVEE (jadi efek *DOF blur* & kabut menyatu mulus dengan garis tinta!).

### 4. **Light Linking & Shadow Linking** (Pencahayaan Ala Studio Film)
- Di Blender 5.3, sebuah lampu bisa di-link agar **hanya menyinari 1 objek saja** (mis. *rim light* emas hanya menyentuh Ka'bah atau tokoh utama, tanpa merusak gelapnya langit badai di belakangnya).
- **Shadow Linking** mengatur objek mana yang boleh/tidak boleh menjatuhkan bayangan — sangat berguna supaya teks/panggung diorama tidak ketutup bayangan yang mengganggu.

### 5. **EEVEE `Indirect Light Intensity` (Bounce Light Instan)**
- Fitur baru Blender 5.1+: kamu bisa menaikkan intensitas **cahaya pantulan tidak langsung** (mis. pantulan warna pasir gurun ke bawah perut gajah, atau pantulan cahaya hangat ke dinding rumah) di EEVEE tanpa biaya waktu render Cycles!

### 6. **Geometry Nodes 5.2+: Simulasi Kain/Rambut (XPBD) & Animasi Pop-Up Prosedural**
- **Node-based Cloth & Hair Physics**: Bendera perang, jubah, layar kapal, atau tirai bisa berkibar realistis tertiup angin langsung dari Geometry Nodes.
- **Pop-Up / Growing World Animation**: Bangunan, pohon, jalan, dan tebing bisa "mekar" dan muncul dari tanah satu per satu seperti **buku pop-up hidup** hanya dengan menggeser 1 parameter *effector*.
- **Simulation Zones**: Hujan dengan percikan air di tanah, burung terbang berkelompok (*boids*), debu/pasir terbawa angin, atau objek pecah/tersusun kembali.

### 7. **Hybrid Pro Asset Pipeline (Mixamo Mocap + Rigify + Poly Haven CC0)**
- Untuk karakter manusia/hewan yang butuh gerak kompleks (berjalan natural, berlari, menengadah berdoa, mendayung kapal), tidak perlu *keyframe* manual satu per satu:
  - Gunakan aset **CC0 gratis** (Poly Haven / Quaternius) + **Rigify** (sudah aktif di Blender 5.3 kamu!) + animasi **Mixamo** yang di-*retarget* otomatis via Python!

### Sumber Riset (`local-research-stack`)
- [Blender 5.1 Release Notes — EEVEE (Raycast Node & Light Path Intensity)](https://developer.blender.org/docs/release_notes/5.1/eevee/)
- [Blender 5.2 LTS Release Notes — Compositor](https://developer.blender.org/docs/release_notes/5.2/compositor/)
- [Blender 5.2 LTS Release Notes — Geometry Nodes & Physics](https://developer.blender.org/docs/release_notes/5.2/geometry_nodes/)
- [Blender 5.3 Manual — Light Linking & Shadow Linking](https://docs.blender.org/manual/en/latest/render/lights/light_linking.html)
