---
name: video-naskah
description: Menulis brief, riset, dan naskah untuk video explainer pendek 9:16 (45–90 detik, narasi TTS Indonesia). Pakai saat user memberi topik atau minta dibuatkan video, skrip, naskah, atau hook. Ini langkah pertama sebelum video-storyboard.
---

# video-naskah

Hasil: `videos/<slug>/brief.md`, `riset.md`, `naskah.md`. `<slug>` memakai huruf kecil dan strip.

Berhenti di akhir dan **tunggu persetujuan naskah**. Jangan lanjut ke storyboard sendiri.

## 1. Brief

Tanyakan hanya yang belum diketahui, maksimal 4:

1. Penontonnya siapa?
2. Satu hal yang harus mereka paham setelah menonton?
3. Sudut atau pendapat user soal topik ini?
4. Ajakan di akhir (CTA)?

Tulis jawabannya di `brief.md`. Kalau user tidak menjawab, tulis asumsinya dan tandai sebagai asumsi.

## 2. Riset

- Cari dan baca sumber (skill `local-tool-stack`, atau pencarian web bawaan). Utamakan sumber primer.
- `riset.md` berupa tabel `# | fakta (parafrase) | sumber (URL, tanggal dibaca)`, diberi nomor F1, F2, …
- Fakta yang tidak ada sumbernya tidak boleh masuk naskah. Catat juga apa yang tidak berhasil diverifikasi.

## 3. Hook

Usulkan 3 hook dengan tipe berbeda, lalu biarkan user memilih:

- **Pertanyaan** yang penonton ingin tahu jawabannya.
- **Salah kaprah** yang dibantah (hanya kalau sumbernya benar-benar membantah).
- **Hasil mengejutkan** yang ada di riset.

## 4. Naskah

| Bagian | Waktu (video 60 dtk) | Isi |
|---|---|---|
| Hook | 0–3 | masalah atau pertanyaan, tanpa salam pembuka |
| Konteks | 3–10 | kenapa penting buat penonton |
| Penjelasan | 10–48 | 2–4 langkah, satu ide per langkah, minimal satu analogi |
| Payoff | 48–55 | jawab hook secara tuntas |
| CTA | 55–60 | satu ajakan |

Format `naskah.md`: tabel `bagian | narasi | fakta (F#)`.

Aturan:

- Satu konsep per video. Ide kedua jadi video berikutnya.
- Tempo suara terukur ±2,9 kata/detik: 45 dtk ≈ 125 kata, 60 dtk ≈ 165, 90 dtk ≈ 250.
- Kalimat pendek, bahasa lisan. Istilah asing langsung dijelaskan.
- Tanpa klaim di luar `riset.md`.
- Tanpa frasa klise: "di era digital ini", "tahukah kamu bahwa", "mari kita selami", "bukan sekadar X, tapi Y".
- Baca ulang sebagai penonton: kalau hook dihapus, apakah isinya masih menjawab sesuatu yang spesifik?

## Selesai

Tampilkan ringkas: hook terpilih, naskah, perkiraan durasi, dan hal yang masih asumsi. Minta persetujuan.
Setelah disetujui, pakai skill `video-storyboard`.
