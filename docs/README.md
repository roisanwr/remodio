# Riset: membuat video Remotion dengan benar

Disusun 8 Des 2026 (Remotion 4.0.549).

## 10 prinsip inti

1. Video adalah fungsi murni dari frame. Tanpa CSS animation, tanpa state, tanpa acak.
2. Agent harus memuat skill resmi Remotion dan membaca docs `.md` terbaru.
3. Brief dan styleframe disetujui sebelum menulis kode.
4. Audio dulu; durasi dan animasi mengikuti timestamp kata.
5. Desain untuk HP: headline ≥84 px, teks pendukung ≥44 px, satu fokus per shot.
6. Aset nyata mengalahkan UI tiruan.
7. Satu brand satu bahasa gerak; variasikan komposisi, batasi jenis efek.
8. Musik, SFX, caption, dan loudness −14 LUFS bukan tambahan.
9. Ukur MP4 hasil render, lalu minta review dari mata yang belum melihat prosesnya.
10. Tegakkan aturan lewat token, komponen, dan validator, bukan hanya prompt.

## Isi

| Dokumen | Topik |
|---|---|
| [01 Fondasi teknis](riset/01-fondasi-teknis.md) | API benar, struktur, render, lisensi |
| [02 Setup agent & skill](riset/02-setup-agent-dan-skill.md) | skill, paket, tool lokal, struktur engine |
| [03 Repo & template](riset/03-repo-template-library.md) | yang layak dipakai/di-clone |
| [04 Desain & motion](riset/04-desain-visual-dan-motion.md) | tipografi, safe zone, pacing, aset |
| [05 Audio & caption](riset/05-audio-voiceover-caption.md) | TTS, caption, SFX, musik, mix |
| [06 Prompting & alur](riset/06-prompting-dan-alur-produksi.md) | brief, storyboard, template prompt |
| [07 QA & render](riset/07-qa-dan-render.md) | gerbang kualitas |
| [08 Musik & SFX](riset/08-musik-dan-sfx.md) | sumber, lisensi, AI lokal, cara mixing |
| [**Audit proyek**](laporan/audit-proyek.md) | perbandingan dengan proyek ini |
| [**Rencana**](laporan/rencana-implementasi.md) | bahan diskusi |
| [**Rancangan skill**](laporan/rancangan-skill.md) | naskah, storyboard, produksi, review |
| [Sumber](sumber.md) | daftar dan tingkat keandalan |
