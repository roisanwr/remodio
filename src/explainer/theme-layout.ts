/**
 * Zona aman 9:16 di 1080x1920. Semua teks harus berada di dalamnya.
 * Dipisah dari theme.ts agar bisa diimpor skrip Node tanpa memuat font.
 */
export const SAFE = { top: 220, bottom: 360, left: 60, right: 180 } as const;

/** Batas atas jalur caption; visual tidak boleh melewatinya. */
export const CAPTION_TOP = 1360;
