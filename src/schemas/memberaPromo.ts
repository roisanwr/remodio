import { z } from "zod";
import promoAudio from "../brands/membera-promo-audio.json";

const SceneAudioSchema = z.object({
  durationInSeconds: z.number().min(2).max(20),
  voiceoverText: z.string(),
  /** Optional audio path under public/ (e.g. "brands/membera/audio/scene-1.wav") */
  audioSrc: z.string().optional(),
});

export const MemberaPromoSchema = z.object({
  showSafeArea: z.boolean().default(false),
  showSubtitles: z.boolean().default(true),
  ctaLabel: z.string().default("Coba Membera · Rp 99rb/bln"),
  ctaSubtext: z.string().default("Cek link di bio untuk demo gratis"),
  scenes: z.object({
    hook: SceneAudioSchema.extend({
      badge: z.string().default("MITOS LAMA"),
      headline: z.string().default("Digitalisasi Gym = Mahal?"),
    }),
    flip99k: SceneAudioSchema.extend({
      badge: z.string().default("STARTER TIER"),
      priceK: z.number().min(1).max(9999).default(99),
      subtitle: z.string().default("Sistem gym profesional, siap jalan hari ini."),
    }),
    starterPack: SceneAudioSchema.extend({
      badge: z.string().default("SUDAH DAPET SEMUA"),
      headline: z.string().default("Lengkap di 99rb"),
      memberName: z.string().default("Raka Pratama"),
      remainingSessions: z.number().min(1).max(99).default(9),
    }),
    scaleUp: SceneAudioSchema.extend({
      badge: z.string().default("SIAP NAIK KELAS"),
      headline: z.string().default("Tumbuh Tanpa Pindah Sistem"),
    }),
    closing: SceneAudioSchema.extend({
      tagline: z.string().default("Ringan Mulai. Siap Berkembang."),
    }),
  }),
});

export type MemberaPromoProps = z.infer<typeof MemberaPromoSchema>;

export const defaultMemberaPromoProps: MemberaPromoProps = {
  showSafeArea: false,
  showSubtitles: true,
  ctaLabel: "Coba Membera · Rp 99rb/bln",
  ctaSubtext: "Cek link di bio untuk demo gratis",
  scenes: {
    hook: {
      durationInSeconds: promoAudio.hook.recommendedSceneSec,
      badge: "MITOS LAMA",
      headline: "Digitalisasi Gym = Mahal?",
      voiceoverText:
        "Banyak pemilik gym masih bertahan di buku & Excel karena dikira digitalisasi itu mahal.",
      audioSrc: promoAudio.hook.audioSrc,
    },
    flip99k: {
      durationInSeconds: promoAudio.flip99k.recommendedSceneSec,
      badge: "STARTER TIER",
      priceK: 99,
      subtitle: "Sistem gym profesional, siap jalan hari ini.",
      voiceoverText:
        "Padahal mulai 99 ribu per bulan di Membera, gym kamu udah jalan kayak sistem profesional.",
      audioSrc: promoAudio.flip99k.audioSrc,
    },
    starterPack: {
      durationInSeconds: promoAudio.starterPack.recommendedSceneSec,
      badge: "SUDAH DAPET SEMUA",
      headline: "Lengkap di 99rb",
      memberName: "Raka Pratama",
      remainingSessions: 9,
      voiceoverText:
        "Absensi QR cepat, kartu digital di HP tanpa download, kuota sesi otomatis, sampai 200 member & 3 staf.",
      audioSrc: promoAudio.starterPack.audioSrc,
    },
    scaleUp: {
      durationInSeconds: promoAudio.scaleUp.recommendedSceneSec,
      badge: "SIAP NAIK KELAS",
      headline: "Tumbuh Tanpa Pindah Sistem",
      voiceoverText:
        "Buka cabang baru? Tinggal upgrade. Multi-cabang, kontrol akses staf, sampai warna brand gym sendiri.",
      audioSrc: promoAudio.scaleUp.audioSrc,
    },
    closing: {
      durationInSeconds: promoAudio.closing.recommendedSceneSec,
      tagline: "Ringan Mulai. Siap Berkembang.",
      voiceoverText:
        "Ringan buat mulai, kuat buat berkembang. Waktunya rapikan gym kamu bareng Membera.",
      audioSrc: promoAudio.closing.audioSrc,
    },
  },
};
