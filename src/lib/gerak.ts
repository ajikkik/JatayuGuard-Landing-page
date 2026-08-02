import { cubicBezier } from "animejs";

/**
 * Token motion — satu sumber untuk seluruh animasi.
 *
 * Kurva identik dengan --ease-canting di globals.css. Easing lambat yang meniru
 * rembesan malam & proses celup, bukan easing snappy khas tech-startup
 * (konsep §2).
 */
export const EASE_CANTING = cubicBezier(0.65, 0, 0.35, 1);

export const DURASI = {
  cepat: 420,
  sedang: 620,
  lambat: 800,
} as const;

/** Jeda antar item saat sekelompok elemen diungkap berurutan. */
export const JEDA_URUT = 70;
