/**
 * Data carousel (murni data, tanpa React) agar bisa dibaca script render dan komponen.
 * Penanda **kata** = kata kunci yang disorot. "\n" = pindah baris.
 * Naskah lengkap + sumber fakta: konten/carousel/<slug>/naskah.md
 */
import type { DarkBackgroundId } from "./backgrounds";
import type { MockupPresetId } from "./mockups";
import type { ScreenSpec } from "./screens";

export type IconName =
  | "Smartphone"
  | "ScanLine"
  | "UserCheck"
  | "History"
  | "Layers"
  | "Hourglass"
  | "Timer"
  | "MessagesSquare"
  | "QrCode"
  | "Dumbbell"
  | "ClipboardList"
  | "ListChecks"
  | "SlidersHorizontal"
  | "UserCog"
  | "ShieldCheck"
  | "Palette"
  | "Shapes"
  | "Users"
  | "BadgeCheck"
  | "Repeat"
  | "CirclePlus"
  | "Store";

export type SlideDef =
  | { kind: "cover"; h: string; sub: string; bg?: DarkBackgroundId }
  | { kind: "point"; h: string; body?: string; icon: IconName; bg?: DarkBackgroundId }
  | { kind: "stat"; h: string; body?: string; value: number; of: number; label: string; note?: string; bg?: DarkBackgroundId }
  | { kind: "list"; h: string; items: { icon: IconName; label: string }[]; bg?: DarkBackgroundId }
  | {
      kind: "mockup";
      h: string;
      body?: string;
      bg?: DarkBackgroundId;
      mockup: MockupPresetId;
      screen?: ScreenSpec;
      secondaryScreen?: ScreenSpec;
      tertiaryScreen?: ScreenSpec;
    }
  | { kind: "cta"; h: string; body: string; bg?: DarkBackgroundId };

export type CarouselDef = {
  id: string;
  slug: string;
  title: string;
  bg?: DarkBackgroundId;
  slides: SlideDef[];
};

const CTA_BODY = "Save postingan ini, atau DM buat tanya-tanya dulu.";

export const CAROUSELS: CarouselDef[] = [
  {
    id: "C02",
    slug: "02-sehari-tanpa-buku",
    title: "Sehari di gym tanpa buku",
    slides: [
      { kind: "cover", h: "Member datang. Apa yang **terjadi** di meja frontdesk?", sub: "Ini alurnya, tanpa buku." },
      { kind: "point", h: "Member **buka QR** di HP.", body: "QR pass-nya ada di HP, lengkap dengan status aktif.", icon: "Smartphone" },
      { kind: "point", h: "Frontdesk **scan.**", body: "Lewat kamera, atau ketik kode member kalau perlu.", icon: "ScanLine" },
      { kind: "point", h: "Status langsung **muncul.**", body: "Foto, nama, paket, masa berlaku, dan sisa kuota.", icon: "UserCheck" },
      { kind: "stat", h: "Kuota **kepotong sendiri.**", body: "Member juga bisa cek sisanya kapan saja.", value: 7, of: 10, label: "sesi PT tersisa", note: "Contoh tampilan" },
      { kind: "point", h: "Riwayat **tercatat.**", body: "Waktu check-in dan cabang yang dikunjungi tersimpan otomatis.", icon: "History" },
      { kind: "cta", h: "Satu alur.\n**Nol buku.**", body: CTA_BODY },
    ],
  },
  {
    id: "C03",
    slug: "03-kuota-hangus",
    title: "Kuota PT hangus",
    slides: [
      { kind: "cover", h: "Sesi PT member **hangus** padahal belum dipakai. Salah siapa?", sub: "Cek dulu urutan potong kuotanya." },
      { kind: "point", h: "Member punya **lebih dari satu** paket sesi.", body: "Masa berlakunya beda-beda.", icon: "Layers" },
      { kind: "point", h: "Salah potong, paket yang hampir habis **terbuang.**", body: "Yang dipotong paket yang masih lama, yang mepet malah hangus.", icon: "Hourglass" },
      { kind: "point", h: "Membera potong dari yang **paling dekat kedaluwarsa.**", body: "Otomatis saat check-in. Nggak perlu hitung manual.", icon: "Timer" },
      { kind: "stat", h: "Member bisa **cek sendiri.**", body: "Lengkap dengan tanggal berlakunya.", value: 7, of: 10, label: "sesi PT tersisa", note: "Contoh tampilan" },
      { kind: "point", h: "Lebih sedikit **debat** di meja frontdesk.", body: "Angka yang dilihat staf dan member berasal dari satu sistem.", icon: "MessagesSquare" },
      { kind: "cta", h: "Kuota aman.\n**Member tenang.**", body: CTA_BODY },
    ],
  },
  {
    id: "C04",
    slug: "04-siapa-pegang-apa",
    title: "Siapa pegang apa",
    slides: [
      { kind: "cover", h: "Semua staf gym kamu **pegang semua akses?**", sub: "Atur siapa boleh apa." },
      {
        kind: "list",
        h: "Tiap jabatan punya **tugasnya.**",
        items: [
          { icon: "QrCode", label: "Frontdesk: scan QR check-in" },
          { icon: "Dumbbell", label: "Trainer: catat sesi PT" },
          { icon: "ClipboardList", label: "Manager: seluruh operasional" },
        ],
      },
      { kind: "point", h: "Pilih jabatan, **izin langsung terisi.**", body: "Izin standar tiap jabatan otomatis tercentang.", icon: "ListChecks" },
      { kind: "point", h: "Mau beda dari standar? **Geser sakelarnya.**", body: "Tambah atau cabut izin untuk staf tertentu.", icon: "SlidersHorizontal" },
      { kind: "point", h: "Butuh jabatan sendiri? **Buat sendiri.**", body: "Beri nama, pilih izinnya, langsung bisa dipakai.", icon: "UserCog" },
      { kind: "point", h: "Owner tetap **pegang kendali.**", body: "Kamu yang menentukan siapa boleh buka apa.", icon: "ShieldCheck" },
      { kind: "cta", h: "Staf fokus tugasnya.\n**Owner tenang.**", body: CTA_BODY },
    ],
  },
  {
    id: "C05",
    slug: "05-gym-kamu-warna-kamu",
    title: "Gym kamu, warna kamu",
    slides: [
      { kind: "cover", h: "Aplikasi member dengan **warna gym kamu** sendiri.", sub: "Bukan warna orang lain." },
      { kind: "point", h: "Masukkan **warna brand** gym kamu.", body: "Pakai kode warna, tampilannya ikut menyesuaikan.", icon: "Palette" },
      { kind: "point", h: "Atur **lengkung sudutnya.**", body: "Dari tegas lurus sampai membulat, sesuai karakter gym.", icon: "Shapes" },
      { kind: "point", h: "Otomatis dipakai **staf & member.**", body: "Satu pengaturan, semua layar ikut berubah.", icon: "Users" },
      { kind: "point", h: "Nggak **numpang** nama orang lain.", body: "Tampilannya terasa seperti aplikasi milik gym kamu.", icon: "BadgeCheck" },
      { kind: "cta", h: "Gym kamu.\n**Warna kamu.**", body: CTA_BODY },
    ],
  },
  {
    id: "C06",
    slug: "06-banyak-cabang-satu-aplikasi",
    title: "Banyak cabang, satu aplikasi",
    slides: [
      { kind: "cover", h: "Cabang makin banyak. Catatan **jangan ikut pecah.**", sub: "Cukup satu aplikasi." },
      { kind: "point", h: "Pindah cabang **satu klik.**", body: "Pilih cabang di bagian atas, data member dan absensi ikut menyesuaikan.", icon: "Repeat" },
      { kind: "point", h: "Tambah cabang **tinggal isi form.**", body: "Nama, kode, alamat, kota, dan zona waktu.", icon: "CirclePlus" },
      { kind: "point", h: "Fasilitas **tiap cabang** bisa beda.", body: "Atur mana yang punya gerbang otomatis, zona PT, atau loker pintar.", icon: "Store" },
      { kind: "point", h: "Riwayat member **tahu cabangnya.**", body: "Tiap kunjungan tercatat lengkap dengan cabang yang didatangi.", icon: "History" },
      { kind: "cta", h: "Banyak cabang.\n**Satu aplikasi.**", body: CTA_BODY },
    ],
  },
];
