import { ExplainerSchema } from "./schema";

/** Satu scene per jenis visual, untuk memeriksa komponen. Bukan konten asli. */
export const galleryProps = ExplainerSchema.parse({
  judul: "Galeri komponen",
  scenes: [
    {
      id: "hook",
      visual: "hook-teks",
      layar: "Kenapa langit berwarna biru?",
      ucap: "Pernah kepikiran, kenapa langit berwarna biru?",
      data: { sorot: ["biru?"], ikon: "matahari" },
    },
    {
      id: "angka",
      visual: "angka-besar",
      layar: "Angka yang penting",
      ucap: "Contoh angka besar yang naik dari nol.",
      data: { angka: 1250, akhiran: " km", label: "contoh label pendukung di bawah angka" },
    },
    {
      id: "analogi",
      visual: "analogi",
      layar: "Bayangkan seperti ini",
      ucap: "Cahaya itu seperti gelombang di air.",
      cue: ["Cahaya", "gelombang"],
      data: {
        kiri: { ikon: "matahari", label: "Cahaya matahari" },
        kanan: { ikon: "gelombang", label: "Gelombang air" },
      },
    },
    {
      id: "alur",
      visual: "alur",
      layar: "Udara memencarkan cahaya ke mana-mana",
      ucap: "Sinar berangkat, menabrak udara, tersebar, lalu sampai ke mata.",
      cue: ["Sinar", "menabrak", "tersebar", "mata"],
      data: {
        node: [
          { ikon: "matahari", label: "Sinar mulai berangkat" },
          { ikon: "udara", label: "Menabrak molekul udara" },
          { ikon: "partikel", label: "Tersebar ke segala arah" },
          { ikon: "mata", label: "Akhirnya sampai ke mata" },
        ],
      },
    },
    {
      id: "banding",
      visual: "banding",
      layar: "Siang lawan senja",
      ucap: "Siang langit biru, senja berubah jingga.",
      cue: ["Siang", "senja"],
      data: {
        kiri: { judul: "Siang", isi: "Jalur cahaya di udara lebih pendek" },
        kanan: { judul: "Senja", isi: "Jalur cahaya di udara jauh lebih panjang" },
        unggul: "kanan",
      },
    },
    {
      id: "daftar",
      visual: "daftar",
      layar: "Tiga pemainnya",
      ucap: "Ada matahari, ada udara, dan ada mata kamu.",
      cue: ["matahari", "udara", "mata"],
      data: { butir: ["Cahaya matahari", "Molekul udara yang kecil", "Mata yang menangkapnya"] },
    },
    {
      id: "waktu",
      visual: "garis-waktu",
      layar: "Urutan kejadian dari pagi sampai malam",
      ucap: "Pagi, siang, lalu sore.",
      data: {
        titik: [
          { waktu: "Pagi", label: "Matahari masih rendah" },
          { waktu: "Siang", label: "Matahari tepat di atas" },
          { waktu: "Sore", label: "Matahari turun lagi ke barat" },
          { waktu: "Malam", label: "Matahari sudah tidak terlihat" },
        ],
      },
    },
    {
      id: "potongan",
      visual: "potongan",
      layar: "Contoh obrolan",
      ucap: "Anak bertanya, orang tua menjawab, anak masih penasaran.",
      data: {
        jenis: "chat",
        baris: [
          "Kok langit warnanya biru?",
          "Karena cahayanya tersebar",
          "Tersebar gimana maksudnya?",
          "Dipantulkan ke segala arah",
          "Oh, jadi begitu ceritanya",
        ],
      },
    },
    {
      id: "rangkuman",
      visual: "rangkuman",
      layar: "Yang perlu diingat",
      ucap: "Cahaya putih itu campuran, biru paling mudah tersebar, jadi langit tampak biru.",
      data: { butir: ["Putih itu campuran warna", "Biru paling mudah tersebar", "Maka langit tampak biru"] },
    },
    {
      id: "cta",
      visual: "cta",
      layar: "Mau tahu yang lain?",
      ucap: "Ikuti untuk penjelasan berikutnya.",
      data: { tombol: "Ikuti sekarang", keterangan: "Satu konsep, satu menit." },
    },
  ],
});
