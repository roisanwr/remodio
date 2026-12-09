# 08 · Musik dan efek suara: sumber, lisensi, cara pakai

Diriset 2026-12-08 lewat SearXNG dan FlareSolverr lokal (Crawl4AI tidak dipakai, token belum diisi).
Konteks: explainer 9:16, 45–90 detik, narasi TTS, mungkin diunggah ke TikTok, Reels, dan Shorts.

**Tanda:** ✅ dibaca di halaman resmi · ⚠️ belum terverifikasi · 💡 praktik/pendapat, bukan dari sumber resmi.

Ini ringkasan, bukan nasihat hukum. Syarat bisa berubah; cek lagi sebelum dipakai untuk iklan.

## 1. Kesimpulan

| Kebutuhan | Pilihan yang disarankan | Biaya |
|---|---|---|
| SFX dasar | 6 suara CC0 dari Remotion + Kenney Interface Sounds | gratis |
| SFX sinematik | Sonniss GDC bundle | gratis |
| SFX khusus yang tidak ada | MOSS-SoundEffect di VoiceStudio-mu | gratis, unduh ±11 GB |
| Musik | ACE-Step 1.5 di GPU-mu, atau Pixabay | gratis |
| Musik untuk iklan / klien | Epidemic Sound (Pro) atau Artlist | langganan |

Satu aturan yang paling penting untuk alur kita: **musik dan SFX dari pustaka bawaan TikTok/Instagram
tidak boleh ditanam di MP4 yang diunggah ke mana-mana** (lihat §2).

## 2. Aturan platform

| Platform | Temuan | Artinya |
|---|---|---|
| TikTok | ✅ Untuk konten promosi, hanya suara dari Commercial Music Library (CML) yang diberi hak di TikTok, dan hanya untuk diposting di TikTok. [Syarat CML](https://www.tiktok.com/legal/page/global/commercial-music-library-user-terms/en) | Konten promosi: jangan tanam musik luar tanpa lisensi sendiri; lagu CML jangan dipakai di platform lain |
| Instagram | ✅ Pustaka musik berlisensi hanya untuk pemakaian pribadi non-komersial; Meta Sound Collection (14.000+ lagu dan suara) boleh komersial di Reels/Stories. [Bantuan](https://help.instagram.com/402084904469945/) | Lagu populer bukan untuk bisnis |
| YouTube Shorts | ✅ Short **lebih dari 1 menit** yang punya klaim hak cipta aktif **diblokir**. Musik royalty-free dari YouTube Audio Library tidak kena klaim Content ID. [Bantuan](https://support.google.com/youtube/answer/13486873?hl=en) | Video kita bisa >60 dtk, jadi satu klaim = video mati |
| YouTube Audio Library | ✅ Bebas klaim Content ID, boleh dimonetisasi; sebagian track CC wajib kredit. [Bantuan](https://support.google.com/youtube/answer/3376882) | Aman untuk YouTube. ⚠️ Pemakaian di luar YouTube tidak dijelaskan di halaman itu |

## 3. Efek suara

| Sumber | Lisensi | Catatan |
|---|---|---|
| [@remotion/sfx](https://www.remotion.dev/docs/sfx) | ✅ per suara. **CC0:** `whip`, `whoosh`, `pageTurn`, `uiSwitch`, `mouseClick`, `shutterModern` | ✅ `ding` tidak jelas lisensinya; banyak sisanya suara meme. Pakai yang CC0 saja, unduh ke `public/sfx/` |
| [Kenney](https://kenney.nl/assets/interface-sounds) | ✅ CC0, boleh komersial | 100 suara UI (klik, pop, konfirmasi) |
| [Sonniss GDC](https://gdc.sonniss.com/) | ✅ royalty-free, komersial, tanpa kredit | Edisi 2026: 7,47 GB WAV kualitas studio. Dilarang dibagikan ulang sebagai SFX (jangan commit ke repo publik) dan dilarang untuk melatih AI. [Lisensi](https://sonniss.com/gdc-bundle-license/) |
| [Freesound](https://freesound.org/help/faq/) | ✅ tiga jenis: CC0, Attribution, Attribution Noncommercial | Saring ke CC0. Yang Noncommercial jangan dipakai |
| [Pixabay SFX](https://pixabay.com/sound-effects/) | ✅ gratis, tanpa kredit; dilarang disebarkan berdiri sendiri | Kualitas campur |
| [Mixkit](https://mixkit.co/license/) | ⚠️ teks lisensi SFX tidak berhasil dibaca | Baca sendiri sebelum dipakai |
| BBC Sound Effects (RemArc) | ✅ lisensi RemArc membatasi pemakaian | 💡 Hindari untuk konten komersial |
| Epidemic / Artlist | ✅ Epidemic: royalty-free, iklan butuh paket Pro/Enterprise. [Harga](https://www.epidemicsound.com/pricing/) | Musik dan SFX dalam satu langganan |

**Terpasang (2026-12-08):** `whoosh`, `whip`, `page-turn`, `switch`, `mouse-click`, `shutter-modern` dari
remotion.media (CC0) di `public/sfx/`. `impact` masih sintesis sendiri (`scripts/make-sfx.ts`).

## 4. Musik

| Sumber | Lisensi | Cocok untuk |
|---|---|---|
| Pixabay Music | ✅ gratis, komersial, tanpa kredit | coba-coba. ⚠️ Risiko klaim Content ID per lagu belum diverifikasi; mengingat aturan Shorts, uji unggah dulu |
| YouTube Audio Library | ✅ lihat §2 | channel YouTube |
| [Incompetech](https://incompetech.com/music/royalty-free/licenses/) | ✅ gratis dengan kredit (CC), atau bayar lisensi tanpa kredit | gaya klasik YouTube |
| [Uppbeat](https://uppbeat.io/pricing) | ⚠️ ada paket gratis dengan batasan; rinciannya tidak berhasil dibaca | cek sendiri |
| Epidemic Sound | ✅ lihat §3 | produksi rutin dan iklan |
| [Artlist](https://artlist.io/) | ⚠️ halaman yang terbaca hanya paket AI; harga katalog stok tidak terambil | produksi komersial |

## 5. Membuat sendiri dengan AI

GPU di server VoiceStudio: **RTX 5060 Ti, VRAM 15,5 GB**, sisa disk 355 GB.

| Model | Untuk | Lisensi | Boleh komersial? |
|---|---|---|---|
| [ACE-Step 1.5](https://github.com/ace-step/ACE-Step-1.5) | musik | ✅ MIT | ya. ✅ Disebut jalan di <4 GB VRAM (versi XL ≥12 GB). Pembuatnya sendiri menyarankan cek orisinalitas dan terbuka soal AI |
| MOSS-SoundEffect v2.0 | SFX 1–30 dtk | ✅ Apache-2.0 (menurut VoiceStudio) | ya. **Sudah didukung VoiceStudio-mu** (`/api/sfx/generate`), belum dipasang, unduhan 11,2 GB |
| [Stable Audio](https://stability.ai/license) | musik dan SFX | ✅ Community License | ya, bila pendapatan tahunan < 1 juta USD |
| [MusicGen / AudioCraft](https://github.com/facebookresearch/audiocraft) | musik | ✅ bobot CC-BY-NC 4.0 | **tidak** |
| [Suno](https://suno.com/pricing) (cloud) | musik | ✅ gratis: tanpa hak komersial, milik Suno ([bantuan](https://help.suno.com/en/articles/2416769)); Pro $8–10/bln: milikmu | hanya paket berbayar |
| [ElevenLabs](https://elevenlabs.io/pricing) (cloud) | SFX dan musik | ✅ lisensi komersial mulai Starter $6/bln | hanya paket berbayar |

## 6. Cara memasangnya di video

### Level

✅ Pedoman aksesibilitas [WCAG 1.4.7](https://www.w3.org/WAI/WCAG21/Understanding/low-or-no-background-audio.html):
suara latar sebaiknya **minimal 20 dB di bawah ucapan**, kecuali bunyi sesaat 1–2 detik.
(Pedoman itu ditulis untuk konten audio saja, tetapi patokannya berguna.)

Master akhir kita: −14 LUFS, true peak ≤ −1 dBTP (sudah otomatis).

Celah di pipeline sekarang: `musik.volume` hanya pengali, jadi hasilnya tergantung seberapa keras file
aslinya. 💡 Samakan dulu kekerasan setiap file musik (mis. `loudnorm=I=-16`) supaya `volume: 0.12`
berarti sama untuk semua lagu.

### Kapan pakai SFX 💡

| Momen | Bunyi |
|---|---|
| Pindah bagian | whoosh pendek, dipasang sedikit sebelum gambar berganti |
| Butir atau node muncul | klik atau pop kecil |
| Jawaban/angka kunci | satu dentum, cukup sekali per video |
| Chat, UI, ketikan | bunyi yang sesuai benda di layar |
| Menjelang payoff | riser singkat, atau musik dihentikan sesaat |

- Bunyi harus mengikuti gerak yang terlihat. Tanpa gerak, tanpa bunyi.
- Jangan semua transisi diberi whoosh yang sama; 3–6 momen per menit sudah terasa.
- Dengar di speaker HP: dentum bass rendah sering tidak terdengar di sana.

### Memilih musik 💡

- Instrumental, tanpa vokal, energi rata, tidak ada melodi yang berebut dengan narasi.
- Explainer: tempo sedang (±90–120 BPM).
- Satu video satu lagu; berhenti rapi di CTA, jangan terpotong.
- Tanpa musik juga sah kalau lagunya tidak menambah apa pun.

## 7. Yang perlu dikerjakan di proyek ini

1. ~~Ganti SFX sintetis dengan paket CC0 Remotion.~~ Selesai. Kenney belum ditambahkan.
2. Folder `public/music/` + `LICENSES.md` berisi asal, lisensi, dan tanggal unduh tiap file.
3. Normalisasi file musik sebelum dipakai.
4. Opsional: coba ACE-Step atau pasang MOSS-SoundEffect.

Pemasangan model dan pengunduhan file menunggu keputusanmu.
