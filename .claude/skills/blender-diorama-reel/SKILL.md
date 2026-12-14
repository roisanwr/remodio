---
name: blender-diorama-reel
description: End-to-end playbook and Blender 5.3 Python toolkit for creating 9:16 stylized 3D/2.5D miniature diorama Reels (Quran stories, Hadith narratives, Islamic explainers) rendered headlessly in Blender and composited with Arabic karaoke overlays & foley audio. Enforces 3 mandatory user approval gates (Audio, Storyboard/Style, and Visual QA Stills) before full animation rendering.
---

# Blender Diorama Reel (`Blender 5.3 + HarfBuzz/Remotion Hybrid`)

Playbook produksi video vertikal **9:16** bergaya **3D/2.5D Stylized Miniature Diorama** menggunakan **Blender 5.3 headless Python (`bpy`)** untuk visual 3D & kamera, lalu komposit kartu ayat Arab (HarfBuzz RTL + harakat + karaoke per kata), subtitle, dan *audio mastering*.

> **Prinsip Inti & Aturan Gerbang Persetujuan (WAJIB!)**:
> 1. **DILARANG langsung render animasi penuh tanpa persetujuan user.** Wajib berhenti dan menunggu ACC user di **3 Gerbang Persetujuan (Gate 1, Gate 2, Gate 3)** di bawah ini, kecuali user secara eksplisit memerintahkan *skip gate*.
> 2. **Scripts are the source; `.blend` is the build artifact.** Jangan edit manual hal penting di GUI tanpa mencatatnya di skrip Python bernomor (`01_world.py`, `02_animate.py`, dst.).
> 3. **Audio & timing dikunci PERTAMA** sebelum membuat storyboard detail & animasi di Blender — durasi tiap *shot* wajib mengikuti batas ayat / narasi.
> 4. **Ayat Al-Qur'an wajib pakai Qari asli** (via skill `quran-audio-clip`, BUKAN AI TTS) dan teks Arab wajib diverifikasi dari API resmi.
> 5. **Jangan render animasi panjang di dalam GUI Blender.** Selalu render lewat CLI *headless* (`blender -b`).

---

## Urutan Produksi Terstandarisasi (5 Tahap + 3 Gerbang ACC)

### Tahap 0 — Naskah, Teks Ayat & Master Audio (`audio/` + `timing.json`)
1. Kunci **naskah narasi** bersama user.
2. Untuk ayat Al-Qur'an, jalankan skill **`quran-audio-clip`** (`fetch_ayah.py`) untuk mengunduh tilawah **Qari asli** dari EveryAyah.com, menarik teks Arab Uthmani/Imla'ei resmi, mendeteksi titik waqaf, dan memotong rapi dengan fade + normalisasi `-16 LUFS`.
3. Untuk narasi VO Indonesia/Inggris, gunakan **`voicestudio-local`** (`voxcpm2`, `48 kHz`), trim hening awal/akhir, lalu gabungkan VO + potongan Qari + *foley/ambient* tipis menjadi `audio/master_audio.m4a`.
4. Susun `timing.json` berisi durasi total, batas frame tiap segmen, subtitle, dan *word-level timestamps* untuk karaoke Arab.

> **⛔ GATE 1 — WAJIB STOP & MINTA ACC USER (Audio & Naskah)**
> Sebelum menyentuh Blender atau membuat storyboard final, **serahkan ke user**:
> - Path file `master_audio.m4a` (dan potongan Qari jika dipotong) agar user bisa **mendengarkan langsung** (cek suara VO, intonasi, jeda, potongan tajwid, dan total durasi).
> - Teks Arab final + teks subtitle yang akan muncul di layar.
> **Tunggu ACC user (atau revisi audio dulu) sebelum lanjut ke Tahap 1!**

---

### Tahap 1 — Storyboard Scene-by-Scene & Pilihan Style (`PLAN.md`)
1. Rujuk katalog style di `docs/blender-style-menu.md` bersama user (tentukan *archetype*, material, mood pencahayaan, dan *engine*: `BLENDER_EEVEE` vs `CYCLES` OptiX).
2. Susun **`PLAN.md`** berisi tabel lengkap setiap *scene / shot*:
   - `Shot #` & `Rentang Detik / Frame` (terkunci ke `timing.json`)
   - `Teks / Audio yang Terdengar` di shot tersebut
   - `Deskripsi Visual & Aksi Objek` (latar, tokoh, pose, transisi)
   - `Sudut & Gerak Kamera` (archetype 4-Node Cinema Rig, focal length, DOF, *shake* jika ada — lihat [references/camera-choreography.md](references/camera-choreography.md))
   - `Mood Pencahayaan` & jaminan **zona aman sepertiga atas (`15–31%`)** bersih untuk subtitle/kartu ayat.

> **⛔ GATE 2 — WAJIB STOP & MINTA ACC USER (Storyboard & Style)**
> Presentasikan ringkasan tabel **scene-by-scene (`PLAN.md`)** dan pilihan **Style Visual** ke user.
> **Tunggu ACC user atas alur adegan & kameranya sebelum mulai membangun scene Blender di Tahap 2!**

---

### Tahap 2 & 3 — Build Scene Modular di Blender 5.3 + Visual QA Preview Stills
Bangun skrip modular (pola *blender-code-dioramas* & *claude-blender-skills*):
```text
projects/<slug>/
├── PLAN.md                   # Storyboard yang sudah di-ACC di Gate 2
├── timing.json               # Timing audio, subtitle & karaoke Arab
├── audio/                    # Potongan Qari asli, klip VO, master_audio.m4a
├── scripts/
│   ├── 01_world_and_set.py   # Dunia diorama 3D, langit, lingkungan, tokoh & prop
│   ├── 02_animate_scene.py   # Animasi objek, pose tokoh, mood cahaya & partikel
│   ├── 03_cameras.py         # Multi-camera 4-Node Cinema Rig + Timeline Markers
│   ├── build_all.py          # Runner utama -> simpan build/<slug>.blend & render QA stills
│   └── 04_composite_overlay.py # Kompositor HarfBuzz/Cairo + FFmpeg
├── build/<slug>.blend        # File Blender utuh (bisa dibuka & di-orbit di GUI!)
└── renders/
    ├── qa/                   # Contact sheet 1 frame per shot (wajib dicek di Gate 3!)
    ├── plate.mp4             # Clean 3D video plate (baru dirender di Tahap 4)
    └── <slug>_final.mp4      # Master MP4 final
```

Import helper siap pakai dari skill ini di setiap skrip:
```python
import sys
sys.path.insert(0, "/home/rois/projects/remodio/.claude/skills/blender-diorama-reel/scripts")
import diorama_kit as dk
import asset_kit as ak
```
- Gunakan `ak.build_smooth_person(...)` + `ak.apply_person_pose(person, "bowed_humble" | "dua_hands_raised" | "confident" | ...)` agar karakter halus ber-siku dan **bebas bug rotasi terbalik (`±X`)**.
- Di setiap *scene* malam, tambahkan **Night Rim Light** via `ak.add_night_rim_light(person["meshes"], ...)` (Blender 5.3 Light Linking) supaya siluet tokoh selalu terbaca jelas tanpa merusak gelapnya suasana.
- `dk.build_ribbed_sky(...)` sudah otomatis melengkung (*hemisphere*) + *zenith cap* — nol kebocoran batas langit di sudut *low-angle*.

Jalankan **TANPA `--render-plate`** dulu (hanya bangun `.blend` + render preview 1 frame per shot ~5 detik):
```bash
blender -b --factory-startup --python-exit-code 1 -P projects/<slug>/scripts/build_all.py
```
Lakukan *self-QA* dulu sebelum memperlihatkan ke user:
- Cek *clipping*, pose tokoh, kontinuitas kostum antar-shot, dan zona aman teks (`15–31%`).
- Cek **eksposur malam**: pastikan tidak ada shot malam di mana siluet tokoh tenggelam menjadi hitam pekat (gunakan `ak.add_night_rim_light`).
- Gabungkan preview menjadi 1 gambar *contact sheet*.

> **⛔ GATE 3 — WAJIB STOP & MINTA ACC USER (Preview Stills & `.blend`)**
> Tunjukkan ke user:
> - Gambar **contact sheet preview** (1 frame perwakilan tiap shot) + ringkasan kamera/pose.
> - Path file **`build/<slug>.blend`** (jika user ingin membuka langsung di Blender).
> **DILARANG menjalankan `--render-plate` (render ratusan/ribuan frame) sebelum user ACC tampilan di Gate 3!**

---

### Tahap 4 — Headless Render Clean Plate (`renders/plate.mp4`)
Baru dijalankan setelah **Gate 1, Gate 2, dan Gate 3 semua di-ACC**:
- **Engine default**: `BLENDER_EEVEE` (cepat di RTX 5060 Ti, 24–32 samples) atau `CYCLES` + `OPTIX` + Denoise untuk *claymation/atmospheric GI*.
- **Resolusi**: `720×1280` (draft review cepat) atau `1080×1920` (master final), `30 fps`, `AgX`.
- **Blender 5.x Video Output Rule**: WAJIB set `scene.render.image_settings.media_type = 'VIDEO'` SEBELUM `file_format = 'FFMPEG'` (sudah ditangani `dk.configure_mp4_output()`).

---

### Tahap 5 — Komposit Overlay, Audio & Final Review
1. Jalankan kompositor reusable **`overlay_kit.py`** (tidak perlu menulis ulang kode overlay di tiap proyek!):
   ```bash
   python3 .claude/skills/blender-diorama-reel/scripts/overlay_kit.py \
     --timing projects/<slug>/timing.json \
     --plate projects/<slug>/renders/plate.mp4 \
     --audio projects/<slug>/audio/master_audio.m4a \
     --out out/<slug>.mp4 --theme night_gold
   ```
   - Mendukung: subtitle VO dinamis (tema `night_gold` / `warm_espresso` / `minimal_light`), kartu perkamen Arab karaoke single/multi-penggalan, *outro card* + *fade to black*, serta transisi **Dip-to-Black antar babak** (`chapterDips` di `timing.json`, mis. transisi Siang → Malam).
2. **Verifikasi Akhir**: Cek `ffprobe` (resolusi, fps, durasi, audio stream) dan inspeksi *contact sheet* / video final sebelum menyerahkan path `.mp4` dan `.blend` ke user.

---

## Aturan Blender 5.3 Khusus (Wajib Diikuti)
Berjalan berdampingan dengan `blender-core`:
- **Engine EEVEE**: `"BLENDER_EEVEE"` (bukan `"BLENDER_EEVEE_NEXT"`).
- **Material Nodes**: jangan set `mat.use_nodes = True` (deprecated di 5.0). Cari node berdasarkan `n.type == 'BSDF_PRINCIPLED'`.
- **Ambient Occlusion EEVEE**: `view_layer.eevee.ambient_occlusion_distance`.
- **Animasi / F-Curves**: Blender 5.x memakai *slotted actions* (`anim_utils.action_get_channelbag_for_slot`). Helper `dk.set_all_fcurves_interpolation()` sudah menangani ini.
- **Scale & Albedo**: 1 unit = 1 meter. Jangan pakai warna hitam murni `#000000` atau putih murni `#FFFFFF`.

---

## Referensi & Toolkit Terkait
- Skill pendamping audio ayat: `.claude/skills/quran-audio-clip/SKILL.md`
- Katalog style visual: `docs/blender-style-menu.md`
- [references/diorama-style-guide.md](references/diorama-style-guide.md) — Resep visual *paper-cutout* & diorama.
- [references/camera-choreography.md](references/camera-choreography.md) — Arsitektur **4-Node Cinema Rig**, 12 archetype kamera, & *physics-based shake*.
- [scripts/diorama_kit.py](scripts/diorama_kit.py) — Library dunia diorama (*hemisphere sky cap*, tebing, material, **4-Node Cinema Rig & Physics Shake**, QA stills).
- [scripts/asset_kit.py](scripts/asset_kit.py) — Karakter halus ber-siku (*subsurf*), preset pose terverifikasi (`bowed_humble`, `dua_hands_raised`, dll.), & Blender 5.3 *Light-Linked Night Rim Light*.
- [scripts/overlay_kit.py](scripts/overlay_kit.py) — Kompositor CLI reusable (HarfBuzz + Cairo + FFmpeg) untuk subtitle VO, kartu Arab karaoke multi-penggalan, *outro*, & transisi *dip-to-black*.
