# Katalog Qari Asli (EveryAyah.com — Gratis & Terverifikasi)

Semua folder di bawah ini berasal dari arsip per-ayat gratis **EveryAyah.com** (`https://everyayah.com/data/<folder>/<SSSAAA>.mp3`) dan dapat diunduh langsung tanpa API key.

## Daftar Qari Pilihan untuk Video Reels & Muhasabah

| Alias CLI (`--qari`) | Nama Qari | Folder EveryAyah | Kualitas | Karakter Suara & Rekomendasi Konten |
| :--- | :--- | :--- | :--- | :--- |
| `yasser` | **Syaikh Yasser Al-Dosari** | `Yasser_Ad-Dussary_128kbps` | 128 kbps | Emosional, syahdu, menyentuh — **#1 untuk muhasabah & renungan malam** |
| `alafasy` | **Syaikh Mishary Rashid Alafasy** | `Alafasy_128kbps` | 128 kbps | Jernih, merdu, lembut — **paling familiar untuk audiens Indonesia** |
| `qatami` | **Syaikh Nasser Al-Qatami** | `Nasser_Alqatami_128kbps` | 128 kbps | Dalam, khusyuk, dramatis — cocok untuk kisah & tema *Lentera Malam* |
| `maher` | **Syaikh Maher Al-Muaiqly** | `MaherAlMuaiqly128kbps` | 128 kbps | Tenang, ritme stabil & mengalir — cocok untuk tadabbur & edukasi |
| `ghamdi` | **Syaikh Saad Al-Ghamdi** | `Ghamadi_40kbps` | 40 kbps | Klasik, teduh, makhraj sangat jelas (bitrate lebih rendah) |
| `sudais` | **Syaikh Abdurrahman As-Sudais** | `Abdurrahmaan_As-Sudais_192kbps` | 192 kbps | Tegas, berwibawa — cocok untuk ayat kisah epik / peringatan |
| `husary` | **Syaikh Mahmoud Khalil Al-Husary** | `Husary_128kbps` | 128 kbps | Tartil lambat, tajwid presisi — terbaik untuk konten belajar/hafalan |
| `abdulbasit` | **Syaikh Abdul Basit (Murattal)** | `Abdul_Basit_Murattal_192kbps` | 192 kbps | Klasik megah, bitrate tinggi 192 kbps |

---

## Aturan Memotong Sebagian Ayat (Etika & Teknis Tajwid)

1. **Hanya potong di tanda waqaf yang sah** (seperti `ۖ`, `ۗ`, `ۚ`, `م`, atau akhir kalimat bermakna sempurna yang tidak merusak arti).
2. **Gunakan `silencedetect` + verifikasi pendengaran**:
   - Script `fetch_ayah.py` mencetak jeda hening otomatis (mis. `silence: 11.15s -> 12.60s`).
   - Pilih titik `--end` di awal jeda hening + sedikit ruang napas/gema alami (`~0.3–0.5s`), lalu biarkan `afade=t=out` meredam sisa napas secara halus.
3. **Jika satu ayat panjang tidak punya jeda panjang**, gunakan transkripsi VoiceStudio (`POST /transcribe`, `mode=accurate`) untuk memastikan timestamp akhir kata yang diinginkan, lalu dengarkan ulang hasil potongnya.
4. **Standar Mixing dengan VO Indonesia**:
   - Sample rate: `48000 Hz`, stereo (`-ac 2`).
   - Loudness target: `-16 LUFS` (`loudnorm=I=-16:TP=-1.5:LRA=11`) untuk masing-masing klip, lalu master akhir di `-14` s.d. `-15 LUFS`.
   - Beri jeda transisi `0.45s` sebelum Qari mulai dan `0.60–0.75s` setelah Qari selesai agar terasa khidmat dan tidak terburu-buru.
