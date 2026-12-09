import { z } from "zod";

/**
 * Kontrak `videos/<slug>/storyboard.json`.
 * Batas panjang teks di sini sengaja ketat: itulah yang menjaga layout tidak meluber.
 */

export const ICON_NAMES = [
  "matahari",
  "mata",
  "awan",
  "udara",
  "gelombang",
  "partikel",
  "ide",
  "otak",
  "orang",
  "orang-banyak",
  "hp",
  "server",
  "database",
  "internet",
  "pesan",
  "surat",
  "paket",
  "kunci",
  "gembok",
  "cari",
  "saring",
  "potong",
  "cpu",
  "kode",
  "buku",
  "uang",
  "jam",
  "rumah",
  "mobil",
  "kilat",
] as const;

const sceneBase = {
  id: z.string().regex(/^[a-z0-9-]+$/, "pakai huruf kecil, angka, dan strip"),
  /** Narasi yang dibaca TTS. Singkatan dan angka dieja. */
  ucap: z.string().min(1),
  /** Ejaan tertulis untuk caption, bila berbeda dari `ucap`. */
  tulis: z.string().min(1).optional(),
  /** Judul di layar. */
  layar: z.string().min(1).max(60),
  /** Kata dari narasi yang memunculkan butir ke-1, ke-2, dan seterusnya. */
  cue: z.array(z.string()).default([]),
  /** `mouse-click` dan `switch` berbunyi tiap butir muncul; lainnya sekali di awal scene. */
  sfx: z
    .enum(["none", "whoosh", "whip", "page-turn", "shutter-modern", "impact", "mouse-click", "switch"])
    .default("none"),
  /** Transisi masuk ke scene ini. Scene pertama mengabaikannya. */
  transisi: z.enum(["fade", "slide", "zoom", "cut"]).default("fade"),
};

const side = z.strictObject({
  ikon: z.enum(ICON_NAMES),
  label: z.string().max(22),
});

const column = z.strictObject({
  judul: z.string().max(16),
  isi: z.string().max(48),
});

export const SceneSchema = z.discriminatedUnion("visual", [
  z.strictObject({
    ...sceneBase,
    visual: z.literal("hook-teks"),
    data: z.strictObject({
      /** Kata di `layar` yang diberi warna aksen. */
      sorot: z.array(z.string()).default([]),
      ikon: z.enum(ICON_NAMES).optional(),
    }),
  }),
  z.strictObject({
    ...sceneBase,
    visual: z.literal("angka-besar"),
    data: z.strictObject({
      angka: z.number(),
      awalan: z.string().max(4).default(""),
      akhiran: z.string().max(6).default(""),
      desimal: z.number().int().min(0).max(2).default(0),
      label: z.string().max(60),
    }),
  }),
  z.strictObject({
    ...sceneBase,
    visual: z.literal("analogi"),
    data: z.strictObject({
      kiri: side,
      kanan: side,
      penghubung: z.string().max(16).default("seperti"),
    }),
  }),
  z.strictObject({
    ...sceneBase,
    visual: z.literal("alur"),
    data: z.strictObject({
      node: z
        .array(z.strictObject({ ikon: z.enum(ICON_NAMES), label: z.string().max(24) }))
        .min(2)
        .max(4),
    }),
  }),
  z.strictObject({
    ...sceneBase,
    visual: z.literal("banding"),
    data: z.strictObject({
      kiri: column,
      kanan: column,
      unggul: z.enum(["kiri", "kanan", "tidak-ada"]).default("tidak-ada"),
    }),
  }),
  z.strictObject({
    ...sceneBase,
    visual: z.literal("daftar"),
    data: z.strictObject({ butir: z.array(z.string().max(34)).min(2).max(3) }),
  }),
  z.strictObject({
    ...sceneBase,
    visual: z.literal("garis-waktu"),
    data: z.strictObject({
      titik: z
        .array(z.strictObject({ waktu: z.string().max(12), label: z.string().max(34) }))
        .min(2)
        .max(4),
    }),
  }),
  z.strictObject({
    ...sceneBase,
    visual: z.literal("potongan"),
    data: z.strictObject({
      jenis: z.enum(["kode", "chat", "ui"]),
      judul: z.string().max(24).default(""),
      baris: z.array(z.string().max(28)).min(1).max(5),
    }),
  }),
  z.strictObject({
    ...sceneBase,
    visual: z.literal("rangkuman"),
    data: z.strictObject({ butir: z.array(z.string().max(34)).min(2).max(3) }),
  }),
  z.strictObject({
    ...sceneBase,
    visual: z.literal("cta"),
    data: z.strictObject({
      tombol: z.string().max(22),
      keterangan: z.string().max(60).default(""),
    }),
  }),
]);

export const StoryboardSchema = z.object({
  judul: z.string(),
  aksen: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/)
    .default("#ffc857"),
  /** Pengaturan suara; satu video memakai satu suara. */
  suaraTts: z
    .object({
      voice: z.string().optional(),
      /** Tag desain suara untuk voice "default". Satu tag saja; gabungan tag terbukti gagal. */
      instruct: z.string().default("female"),
      speed: z.number().min(0.5).max(1.5).optional(),
      seed: z.number().int().default(7),
    })
    .default({ seed: 7, instruct: "female" }),
  musik: z
    .object({
      /** Path relatif terhadap `public/`. */
      src: z.string(),
      volume: z.number().min(0).max(1).default(0.12),
    })
    .optional(),
  scenes: z.array(SceneSchema).min(1),
});

export const WordSchema = z.object({
  text: z.string(),
  start: z.number(),
  end: z.number(),
});

export const SceneVoiceSchema = z.object({
  src: z.string(),
  duration: z.number().positive(),
  words: z.array(WordSchema),
});

/** Props composition: storyboard ditambah hasil `npm run voice`. */
export const ExplainerSchema = StoryboardSchema.extend({
  suara: z.record(z.string(), SceneVoiceSchema).default({}),
  /** Dipakai skrip QA: latar hitam polos tanpa dekorasi untuk memeriksa safe zone. */
  cekZona: z.boolean().default(false),
});

export type Scene = z.infer<typeof SceneSchema>;
export type Storyboard = z.infer<typeof StoryboardSchema>;
export type ExplainerProps = z.infer<typeof ExplainerSchema>;
export type Word = z.infer<typeof WordSchema>;
export type SceneVoice = z.infer<typeof SceneVoiceSchema>;
export type IconName = (typeof ICON_NAMES)[number];
