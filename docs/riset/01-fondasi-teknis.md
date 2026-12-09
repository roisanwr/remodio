# 01 — Fondasi teknis Remotion (cara yang benar)

Berlaku untuk Remotion 4.0.549 (rilis 7 Des 2026). Proyek ini di 4.0.548.

## 1. Model mental

Video = fungsi murni `frame → gambar`. Remotion merender frame secara paralel di banyak tab, tidak berurutan. Konsekuensinya ([flickering](https://www.remotion.dev/docs/flickering)):

- Komponen harus menghasilkan gambar yang sama setiap dipanggil untuk frame yang sama.
- Tidak boleh bergantung pada urutan frame, timer, `Math.random()` (pakai `random(seed)`), atau `Date.now()`.
- CSS `transition`, `animation`, dan kelas Tailwind `animate-*` tidak akan ter-render benar.
- `--concurrency=1` hanya menutupi gejala, bukan memperbaiki.

Aset harus ditunggu: pakai komponen Remotion (`<Img>`, `<Video>`, `<Audio>`) atau `delayRender()` untuk fetch data. Ukur teks hanya setelah font termuat.

## 2. Komponen yang dipakai di kode baru

| Kebutuhan | Pakai | Jangan |
|---|---|---|
| Audio / video | `<Audio>`, `<Video>` dari `@remotion/media` | `<Audio>` / `<Video>` dari `remotion` (sekarang bernama `Html5Audio` / `Html5Video`) |
| Font | `@remotion/google-fonts` atau `@remotion/fonts`, batasi weight & subset | `<link>` CSS biasa |
| Ukur / paskan teks | `@remotion/layout-utils` (`fitText`, `measureText`, `fillTextBox`) | menebak font size |
| Transisi | `TransitionSeries` | menggeser manual |
| Efek piksel | `@remotion/effects` (blur, glow, noise, vignette, lightLeak, dll.) | tiruan CSS berat |
| Motion blur | `motionBlur` pada transisi, atau `<HtmlInCanvasMotionBlur>` | blur CSS |
| Install paket | `npx remotion add <paket>` | `npm i` (versi bisa tidak sinkron) |

Sumber: [video-tags](https://www.remotion.dev/docs/video-tags), [performance](https://www.remotion.dev/docs/performance), skill resmi `remotion-markup`.

## 3. Timing dan animasi

Rekomendasi skill resmi saat ini: `interpolate()` + `Easing`, ditulis **inline di prop `style`**, dengan properti `translate` / `scale` / `rotate` terpisah (bukan string `transform`). Alasannya: Studio bisa mengedit keyframe tersebut secara visual.

```tsx
const frame = useCurrentFrame();
const {fps} = useVideoConfig();

<Interactive.Div
  name="Headline"
  style={{
    opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    }),
    translate: interpolate(frame, [0, 0.4 * fps], ['0px 40px', '0px 0px'], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.spring({damping: 200}),
    }),
  }}
/>
```

- Selalu `clamp`.
- Tulis waktu sebagai `detik * fps`, bukan angka frame mati.
- Animasi `scale`: tambahkan `output: 'perceptual-scale'`.
- `spring()` tetap sah. Pilihan `interpolate` + `Easing.spring` terutama demi editabilitas.
- Prinsip performa: `useCurrentFrame()` diletakkan di komponen terkecil yang membutuhkannya.

## 4. Struktur multi-scene

- Tiap scene besar = komponen sendiri (bisa didaftarkan sebagai composition tersendiri agar bisa dipreview dan diedit terpisah).
- Scene berurutan yang saling menempel: `TransitionSeries`. Durasi total = jumlah scene − jumlah overlap transisi.
- `TransitionSeries.Overlay` menaruh efek di titik potong tanpa memendekkan timeline.
- Elemen yang **persisten** (logo, progress bar, caption) diletakkan **di luar** `TransitionSeries`. Kalau di dalam scene, mereka ikut tergeser saat transisi.

## 5. Data-driven

- Schema Zod pada `<Composition>` → bisa diedit di Studio, bisa dikirim sebagai `--props=file.json`.
- `calculateMetadata()` menghitung durasi dari data nyata, termasuk **mengukur durasi file audio** (Mediabunny), bukan dari angka yang disalin manual.
- Di Remotion 5.0, props yang tidak lolos schema akan menggagalkan render (di 4.0 hanya warning).
- Pisahkan dua teks: `displayText` (layar) dan `spokenText` (TTS).

## 6. Render, encoding, kualitas

| Setelan | Rekomendasi | Alasan |
|---|---|---|
| Codec | H.264 + AAC, 48 kHz | Kompatibilitas |
| Color space | `bt709` | Akurasi warna; default baru di 5.0. Rekomendasi upload YouTube juga BT.709 |
| CRF | default 18; 16 untuk master | makin kecil makin bagus |
| Image format | `jpeg` + `--jpeg-quality=90–95`, atau `png` untuk teks/gradien halus | default JPEG hanya 80 |
| Tajam di layar retina | `--scale=2` bila perlu 4K | [quality](https://www.remotion.dev/docs/quality) |
| Concurrency | cari dengan `npx remotion benchmark` | |
| GPU encode | NVENC hanya GPU NVIDIA; mesin ini tidak terdeteksi punya `nvidia-smi` | abaikan |
| Banyak still | `npx remotion render <id> out/dir --frames=0,30,90 --image-format=png` (sekali bundle) | jauh lebih cepat daripada memanggil `still` berulang |

`remotion.config.ts` yang disarankan:

```ts
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setColorSpace('bt709');
Config.setCrf(18);
```

Sudah diuji di mesin ini: tanpa flag, keluaran `yuvj420p / full range / bt470bg`; dengan `--color-space=bt709` menjadi `yuv420p / tv / bt709`.

Efek berbasis GPU (`box-shadow`, gradien, `filter: blur`) lambat di cloud tanpa GPU.

## 7. Lisensi (wajib dicek)

[Pricing](https://www.remotion.dev/docs/license/pricing):

- **Gratis**: individu, atau perusahaan sampai 3 orang (termasuk komersial). Juga non-profit.
- **Company License**: ≥4 orang. "Creators" $25/bulan per seat (pembuatan manual, termasuk pakai AI agent); "Automators" $0,01 per render, minimum $100/bulan (render massal, aplikasi prompt-to-video, Player).
- [Perubahan 5.0](https://www.remotion.dev/docs/license/5-0-changes): kontraktor, freelancer, dan founder ikut dihitung; Automators wajib melaporkan jumlah render.

## 8. Yang akan datang (Remotion 5.0, belum rilis)

Flag CLI tak dikenal jadi error; props invalid menggagalkan render; WebGL/WebGPU aktif default; `TransitionSeries` tidak lagi mendukung `layout="none"`. Lihat [migrasi 5.0](https://www.remotion.dev/docs/5-0-migration).
