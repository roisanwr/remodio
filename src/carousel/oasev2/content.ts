import type { OaseV2CarouselDef } from "./types";

export const OASEV2_CAROUSELS: OaseV2CarouselDef[] = [
  {
    id: "O01",
    slug: "01-waktu-dan-doomscrolling",
    title: "Waktu dan Doomscrolling",
    pillar: "agama",
    caption:
      "Reminder ini buat kita semua, termasuk yang nulis.\n\nKalau kamu baca ini sambil scroll, nggak apa-apa, tapi habis ini taruh dulu HP-nya ya 😅\n\nSave pengingat ini dan bagikan ke keluarga atau teman yang butuh jeda sejenak dari layar.\n\n---\nPondok IT Oase Ilmu — Jago IT, Jago Ngaji\n🌐 oaseilmu.com | 📲 WA 085175455334 | 📷 @pondokitoaseilmu\n\n#PondokITOaseIlmu #OaseIlmu #JagoITJagoNgaji #AdabDigital #Doomscrolling #MuhasabahWaktu #ParentingDigital",
    slides: [
      {
        kind: "cover",
        bg: "sky-oase-horizon",
        headline: '"Cuma cek notif\n**sebentar.**"',
        badge: "(3 jam kemudian...)",
        subtitle: "Geser, ini bukan buat nyalahin siapa-siapa. Kita semua pernah kena.",
      },
      {
        kind: "steps",
        bg: "photo-sky-glass",
        headline: "Niatnya buka HP\nbuat **satu chat.**",
        steps: [
          {
            icon: "MessageSquare",
            title: "Bales 1 chat",
            sub: "Cuma sebentar kok, habis ini ditutup.",
          },
          {
            icon: "PlayCircle",
            title: "Kebuka Story & Reels",
            sub: "Nonton satu video dulu, mumpung lewat.",
          },
          {
            icon: "RefreshCw",
            title: '"Satu video lagi"',
            sub: "Tahu-tahu jempol pegel, mata perih, lupa tadi mau ngapain.",
          },
        ],
      },
      {
        kind: "stat",
        bg: "sky-swiss-circuit",
        headline: "5 jam sehari\nkedengarannya **biasa aja.**",
        conversionPill: "5 jam / hari  →  1.825 jam / tahun",
        bigNumber: "76",
        bigUnit: "HARI",
        bigSub: "Nonstop. Tanpa tidur, tanpa makan.",
        barFilled: 3,
        barTotal: 12,
        takeaway: "Dua bulan lebih umur kita habis buat ngeliatin layar.",
      },
      {
        kind: "dalil",
        bg: "photo-sunlit-quran",
        source: "QS. AL-'ASR : 1–3",
        arabic: "وَالْعَصْرِ ۝ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ",
        quote:
          '"Demi masa. Sesungguhnya manusia itu benar-benar dalam kerugian, kecuali yang beriman, beramal saleh, saling menasihati dalam kebenaran dan kesabaran."',
        reflection: "Allah sampai bersumpah atas nama waktu.\nSepenting itu.",
        reflectionMaxWidth: 460,
      },
      {
        kind: "pair",
        bg: "photo-sunlit-mashrabiya",
        headline: "Dua nikmat yang\nsering bikin **tertipu:**",
        items: [
          {
            icon: "HeartPulse",
            title: "Sehat",
            sub: "Baru terasa mahal saat mulai sakit.",
          },
          {
            icon: "Clock",
            title: "Waktu Luang",
            sub: "Sering habis begitu aja di depan layar.",
          },
        ],
        reflection:
          "Tertipu itu bukan karena nggak punya — tapi karena punya, nggak sadar, lalu habis begitu aja.",
        source: "HR. Bukhari",
      },
      {
        kind: "reflection",
        bg: "photo-dua-mosque",
        headline: "Kelak kaki kita takkan\nbergeser sebelum **ditanya:**",
        questions: [
          { bold: "Umur", rest: "dihabiskan untuk apa?" },
          { bold: "Masa muda", rest: "dipakai untuk apa?" },
        ],
        source: "HR. Tirmidzi",
        punchLead: "Jawabannya mau apa?",
        punchQuote: '"Scroll, ya Allah"?',
        punchMaxWidth: 500,
      },
      {
        kind: "checklist",
        bg: "sky-muqarnas-facets",
        headline: "Bukan disuruh\n**buang HP.**",
        subtitle: "Mulai dari 5 langkah kecil ini:",
        items: [
          "Matikan notifikasi yang nggak penting",
          "Pasang batas waktu aplikasi (IG, TikTok, dll)",
          "HP jangan dibawa ke kasur",
          'Tanya sebelum scroll: "ini nambah apa buat aku?"',
          "Ganti sebagian waktunya: muroja'ah, baca, olahraga",
        ],
        footerQuote:
          '"Di antara tanda baiknya Islam seseorang adalah meninggalkan hal yang tidak bermanfaat baginya."',
        footerSource: "HR. Tirmidzi",
      },
      {
        kind: "cta",
        bg: "photo-white-dome",
        headline: "Manfaatkan\n**sebelum hilang.**",
        reminders: [
          { icon: "Zap", bold: "Mudamu", rest: "sebelum tuamu." },
          { icon: "HeartPulse", bold: "Sehatmu", rest: "sebelum sakitmu." },
          { icon: "Clock", bold: "Luangmu", rest: "sebelum sibukmu." },
        ],
        source: "HR. Al-Hakim",
        ctaPrimary: "Save",
        ctaSecondary: "Share",
      },
    ],
  },
];
