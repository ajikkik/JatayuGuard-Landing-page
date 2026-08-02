"use client";

import { useSyncExternalStore } from "react";

const KUERI = "(prefers-reduced-motion: reduce)";

/**
 * Deteksi prefers-reduced-motion — requirement non-negotiable (brief §8).
 *
 * Reaktif, bukan sekali baca: pengguna bisa mengubah setelan sistem saat
 * halaman terbuka. Dipakai bersama oleh demo Batik Risk Index dan (nanti)
 * Lenis di Fase 3, supaya keduanya memakai satu sumber kebenaran.
 *
 * useSyncExternalStore dipakai karena matchMedia memang store eksternal —
 * lebih tepat daripada useState + useEffect, dan cuplikan server membuat
 * render pertama cocok antara server dan klien.
 */

function langgan(saatBerubah: () => void) {
  const mq = window.matchMedia(KUERI);
  mq.addEventListener("change", saatBerubah);
  return () => mq.removeEventListener("change", saatBerubah);
}

const cuplikanKlien = () => window.matchMedia(KUERI).matches;

/** Di server tidak ada media query — anggap animasi normal. */
const cuplikanServer = () => false;

export function useHematGerak() {
  return useSyncExternalStore(langgan, cuplikanKlien, cuplikanServer);
}
