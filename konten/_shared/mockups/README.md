# Koleksi 36 Preset Mockup Device — Carousel Membera

Katalog **36 preset mockup device** (`1080 × 1350`, 4:5 Instagram) yang dirancang duduk di atas 36 background dark Membera tanpa menyentuh file background yang sudah ada. Mencakup **HP, Tangan + HP, Multi-HP, Tablet, Laptop, dan Kombo Ekosistem**.

## File hasil render

- **Contact sheet 4×9 (terpasang di atas background dark + contoh UI Membera):** `katalog-preview.png`
- **Contact sheet 4×9 (hanya siluet device & slot layar kosong):** `katalog-polos.png`
- **PNG satuan preview:** `preview/01-phone-center-peek.png` … `preview/36-combo-hand-tablet.png`
- **PNG satuan latar transparan (siap tumpuk di Canva/Figma):** `transparan/01-phone-center-peek.png` … `transparan/36-combo-hand-tablet.png`

## Daftar 36 Preset (9 keluarga × 4 variasi)

| Baris | Keluarga | Kode & ID Preset | Device |
|---|---|---|---|
| **1** | **Phone: Clean** | `01` `phone-center-peek`, `02` `phone-float-center`, `03` `phone-tilt-right`, `04` `phone-tilt-left` | HP |
| **2** | **Phone: 3D & Crop** | `05` `phone-iso-left`, `06` `phone-iso-right`, `07` `phone-macro-zoom`, `08` `phone-side-bleed` | HP |
| **3** | **Phone: Hand Held** | `09` `hand-phone-center`, `10` `hand-phone-right`, `11` `hand-phone-tilt`, `12` `hand-phone-closeup` | Tangan Asli + HP |
| **4** | **Phone: Multi** | `13` `phone-duo-overlap`, `14` `phone-duo-fan`, `15` `phone-trio-showcase`, `16` `phone-duo-stagger` | 2–3 HP |
| **5** | **Tablet: Studio** | `17` `tablet-landscape-center`, `18` `tablet-landscape-peek`, `19` `tablet-portrait-tilt`, `20` `tablet-right-bleed` | Tablet |
| **6** | **Tablet: 3D & Dual** | `21` `tablet-iso-left`, `22` `tablet-iso-right`, `23` `tablet-flatlay-angle`, `24` `tablet-duo-stack` | 1–2 Tablet |
| **7** | **Laptop: Clean** | `25` `laptop-front-center`, `26` `laptop-right-bleed`, `27` `laptop-left-bleed`, `28` `laptop-bottom-closeup` | Laptop |
| **8** | **Laptop: 3D & Panel** | `29` `laptop-iso-left`, `30` `laptop-iso-right`, `31` `laptop-float-tilt`, `32` `laptop-dual-screens` | Laptop (+ Panel UI) |
| **9** | **Ecosystem Combo** | `33` `combo-tablet-phone`, `34` `combo-laptop-phone`, `35` `combo-laptop-tablet`, `36` `combo-hand-tablet` | Gabungan Device |

## Cara mengisi layar sendiri (Screenshot Asli atau UI Bawaan)

1. Simpan screenshot asli aplikasi Membera ke `public/brands/membera/screens/` (misal `dashboard.png`, `qr-member.png`, `frontdesk.png`).
2. Pasang kombinasi **background + mockup + isi layar** langsung di `src/carousel/content.ts`:

```ts
{
  kind: "mockup",
  bg: "photo-frontdesk-counter",         // pilih dari 36 background dark
  mockup: "combo-hand-tablet",           // pilih dari 36 preset mockup
  h: "Scan di depan.\n**Otomatis tercatat.**",
  // Bisa pakai screenshot asli:
  screen: { type: "image", src: "brands/membera/screens/qr-member.png" },
  secondaryScreen: { type: "image", src: "brands/membera/screens/frontdesk.png" },
  // Atau pakai UI bawaan Membera ("qr-pass" | "frontdesk-scan" | "owner-dashboard" | "staff-roles" | "pt-quota" | "whitelabel-amber" | "whitelabel-crimson" | "branch-switcher"):
  // screen: { type: "ui", preset: "qr-pass" },
}
```

## Perintah

- Preview interaktif di Remotion Studio: `npm run dev` → folder **`Membera-Device-Mockups`**
- Render ulang seluruh 36 preset: `npm run carousel:mockup`
