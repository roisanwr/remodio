# Rancangan skill produksi (draf untuk dikoreksi)

Target: **explainer konsep · 9:16 · 45–90 detik · narasi TTS lokal (Indonesia)**.

> **Status 2026-12-08: disetujui dan sudah dibuat.** Panduan yang berlaku sekarang ada di
> `.claude/skills/video-*`. Dokumen di bawah adalah rancangan awal. Yang berbeda saat dibuat:
> - `cue` berupa daftar kata (`["dipecah"]`), bukan `{kata, aksi}`.
> - `transisi`: `fade | slide | zoom | cut` (tidak ada `match`).
> - Hasil suara juga disimpan di `voice.json` dan `voice-report.md`.
> - Suara default `instruct: "female"`; instruct gabungan terbukti sering gagal di OmniVoice.
> - Musik didukung, tapi belum ada file musik.

## Alur

```
topik → [video-naskah] → ✋ setujui naskah
      → [video-storyboard] → ✋ setujui alur + 2–3 still gaya
      → [video-produksi] → draf MP4
      → [video-review] → ✋ tonton di HP → master
```

✋ = berhenti menunggu kamu. Tiga titik saja.

Tiap video punya satu folder:

```
videos/<slug>/
  brief.md  riset.md  naskah.md  storyboard.json
  captions.json  qa.md  out/
```

## 1. `video-naskah`

**Dipakai saat:** kamu memberi topik.
**Hasil:** `brief.md`, `riset.md`, `naskah.md`.

1. Tanya maksimal 4 hal: penontonnya siapa, satu hal yang harus mereka paham, sudut/pendapatmu, CTA.
2. Riset lewat tool lokal. Setiap fakta dan angka dicatat dengan sumbernya.
3. Usulkan **3 hook** berbeda tipe (pertanyaan, salah kaprah, hasil mengejutkan), kamu pilih.
4. Tulis naskah:

| Bagian | Waktu (video 60 dtk) | Isi |
|---|---|---|
| Hook | 0–3 | masalah atau pertanyaan, tanpa salam pembuka |
| Konteks | 3–10 | kenapa penting buat penonton |
| Penjelasan | 10–48 | 2–4 langkah, satu ide per langkah, minimal satu analogi |
| Payoff | 48–55 | jawab hook secara tuntas |
| CTA | 55–60 | satu ajakan |

Aturan:
- Hanya **satu konsep** per video.
- Anggaran ±2,7–3 kata/detik (perkiraan dari lima file voice di proyek ini), jadi 60 detik ≈ 160–175 kata. Durasi akhir mengikuti audio.
- Kalimat pendek, bahasa lisan, istilah asing langsung dijelaskan.
- Dua versi teks: `ucap` (dieja untuk TTS) dan `layar`.
- Tanpa klaim yang tidak ada di `riset.md`. Tanpa frasa klise AI.

## 2. `video-storyboard`

**Dipakai saat:** naskah disetujui.
**Hasil:** `storyboard.json` dan 2–3 still gaya.

Tiap scene memilih satu **jenis visual**:

| Jenis | Untuk |
|---|---|
| `hook-teks` | tipografi raksasa pembuka |
| `angka-besar` | satu statistik |
| `analogi` | dua benda/ide disandingkan |
| `alur` | diagram proses yang tergambar bertahap |
| `banding` | sebelum/sesudah, A vs B |
| `daftar` | maksimal 3 butir, muncul saat disebut |
| `garis-waktu` | urutan kejadian |
| `potongan` | cuplikan kode, chat, atau UI |
| `rangkuman` | tiga hal yang diingat |
| `cta` | penutup |

Contoh satu scene:

```json
{
  "id": "alur-1",
  "visual": "alur",
  "ucap": "Pertama, pesanmu dipecah jadi potongan kecil.",
  "layar": "Dipecah jadi potongan",
  "data": {"node": ["Pesan", "Potongan"]},
  "cue": [{"kata": "dipecah", "aksi": "pecah"}],
  "sfx": "whoosh",
  "transisi": "match"
}
```

Aturan:
- Teks layar ≤7 kata; satu fokus per scene.
- Perubahan visual tiap ±2–3 detik, dipicu **kata** (`cue`), bukan angka frame.
- Jenis visual yang sama tidak berurutan.
- Durasi tidak ditulis di sini; dihitung dari audio.

## 3. `video-produksi`

**Dipakai saat:** storyboard disetujui.

1. TTS per scene (VoiceStudio), satu suara dan seed tetap.
2. STT balik: bandingkan dengan `ucap`, tandai yang meleset untuk kamu dengar.
3. Timestamp kata → `captions.json` (teks dari naskah, waktu dari STT).
4. Normalisasi suara.
5. Rakit scene dari pustaka komponen per jenis visual. Komponen baru hanya bila tidak ada yang cocok.
6. SFX dari cue sheet; musik dengan ducking.
7. Caption per kata di layer tetap, di luar transisi.

Mengikuti skill resmi Remotion untuk urusan kode.

## 4. `video-review`

**Dipakai saat:** ada draf MP4.

- **Otomatis (`npm run qa`):** typecheck, warna bt709, −14 LUFS, layar diam, safe zone, ukuran font, contact sheet.
- **Visual:** frame 0, tiap scene, tengah transisi, simulasi lebar HP.
- **Isi, oleh agent berkonteks bersih:** paham tanpa suara? hook terjawab? klaim sesuai `riset.md`?
- Hasil `qa.md` berisi nomor frame dan perbaikan. Maksimal 2 putaran perbaikan otomatis, lalu lapor.

## Kode pendukung yang ikut dibuat

- Schema Zod untuk `storyboard.json` dan satu composition generik pembacanya.
- Skrip `voice` (TTS + STT + caption) yang tidak terikat satu brand.
- Skrip `qa`.
- Komponen visual dibuat bertahap: mulai dari yang dibutuhkan video pertama.

## Yang masih perlu kamu tentukan

1. Channel ini untuk Membera, brand pribadimu, atau netral?
2. Topik video percobaan pertama?
3. Kamu punya musik, atau aku carikan yang CC0?
4. Skill cukup di `.claude/skills/`, atau disalin juga ke `.agents/skills/` untuk Antigravity?
