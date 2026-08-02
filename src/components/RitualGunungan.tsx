"use client";

import { useEffect, useRef } from "react";
import { createTimeline, utils } from "animejs";
import { EASE_CANTING } from "@/lib/gerak";
import { useHematGerak } from "@/lib/useHematGerak";
import { Gunungan } from "./Gunungan";

/**
 * Ritual gunungan — tirai wayang menutup lalu dibuka (konsep §4, dimodifikasi).
 *
 *   STATE 1  Tutup   latar Malam pekat menutupi hero, dua kayon besar muncul
 *                    dari gelap dalam posisi miring ke dalam 25°.
 *   STATE 2  Buka    dalang membuka: untilt dulu ke 0°, BARU geser ke tepi
 *                    sambil latar tirai memudar. Berurutan, bukan bersamaan.
 *   STATE 3  Settle  vignette di tepi mengapit headline. Makin discroll makin
 *                    mengecil & transparan — dalang mundur dari panggung.
 *
 * TIGA LAPIS PENGAMAN, karena tirai yang macet menutup = halaman tak terbaca:
 *   1. STATE 3 adalah default CSS. Tanpa JS, hero langsung tampil terbuka.
 *   2. Skrip inline di layout melepas class "tirai" setelah 5 detik. Skrip itu
 *      polos, tidak bergantung React maupun anime.js.
 *   3. Timer di bawah memaksa State 3 kalau timeline tidak selesai.
 *
 * Headline TIDAK pernah dianimasikan. Ia dirender penuh sejak paint pertama dan
 * hanya tertutup tirai secara visual — teksnya tetap ter-paint, sehingga LCP
 * tidak ikut tertahan selama ritual berjalan.
 */

/* Parameter dipisah supaya gampang disetel tanpa membongkar timeline.
   geser & skala dinyatakan sebagai kelipatan lebar viewport / skala dasar. */
/* geser & skala dihitung RELATIF terhadap posisi settle. Karena posisi settle
   pernah didorong lebih jauh keluar layar (lg:-left-4 → lg:-left-[12%]), titik
   tutupnya ikut mundur ~11% lebar viewport di tiap sisi dan ritualnya terasa
   jauh. Kedua nilai di bawah menutup selisih itu sekaligus membuat kayon
   terasa lebih dekat ke penonton saat menutup. */
const SETELAN = {
  besar: { tilt: 25, geser: 0.3, skala: 2.9, laju: 1, settle: 0.14 },
  /* Layar sempit butuh skala jauh lebih besar untuk kesan menutup yang sama,
     karena kayon di posisi settle-nya memang jauh lebih kecil di sana.
     Durasi ~20% lebih cepat supaya tidak terasa lambat (konsep §9). */
  kecil: { tilt: 25, geser: 0.3, skala: 4.2, laju: 0.8, settle: 0.1 },
} as const;
/* settle HARUS sama dengan opacity .ritual-kayon di globals.css — kalau
   berbeda, kayon melompat terangnya begitu timeline selesai. */

export function RitualGunungan({ gambar }: { gambar?: string | null }) {
  const hematGerak = useHematGerak();

  const wadahRef = useRef<HTMLDivElement>(null);
  const tiraiRef = useRef<HTMLDivElement>(null);
  const kiriRef = useRef<HTMLDivElement>(null);
  const kananRef = useRef<HTMLDivElement>(null);
  const cahayaRef = useRef<HTMLDivElement>(null);

  /* --- Ritual: State 1 → 2 → 3 --- */
  useEffect(() => {
    const wadah = wadahRef.current;
    const tirai = tiraiRef.current;
    const kiri = kiriRef.current;
    const kanan = kananRef.current;
    const cahaya = cahayaRef.current;
    if (!wadah || !tirai || !kiri || !kanan || !cahaya) return;

    const besar = window.matchMedia("(min-width: 768px)").matches;
    const s = besar ? SETELAN.besar : SETELAN.kecil;

    /* Turunkan kembali ke belakang konten. WAJIB dipanggil di setiap jalur
       keluar — kalau terlewat, kayon menutupi headline & tombol selamanya. */
    const keBelakangKonten = () => {
      wadah.style.zIndex = "0";
    };

    const buka = () => {
      /* State 3 paksa — dipakai kalau animasi gagal atau tenggat lewat. */
      document.documentElement.classList.remove("tirai");
      keBelakangKonten();
      utils.set(tirai, { opacity: 0 });
      utils.set([kiri, kanan], {
        x: 0,
        rotate: 0,
        scale: 1,
        opacity: s.settle,
      });
      utils.set(cahaya, { opacity: 0.45, scale: 1 });
    };

    /* Reduced motion: State 3 sudah jadi default CSS dan class "tirai" tidak
       pernah dipasang, jadi tidak ada yang perlu dikerjakan. */
    if (hematGerak) return;

    let tl: ReturnType<typeof createTimeline>;
    try {
      const geser = Math.round(window.innerWidth * s.geser);
      const d = (ms: number) => Math.round(ms * s.laju);

      /* Naikkan ke atas konten HANYA selama tirai menutup. */
      wadah.style.zIndex = "20";

      // ---- STATE 1: pasang posisi tertutup sebelum timeline mulai ----
      /* Tirai WAJIB dikunci ke opacity 1 di sini. Class "tirai" dilepas di
         bawah, dan timeline baru menyentuh opacity tirai pada detik 1,7 —
         tanpa baris ini ada jeda tanpa pemilik, CSS mengembalikannya ke 0,
         dan tirai tidak pernah benar-benar menutup. */
      utils.set(tirai, { opacity: 1 });
      utils.set(kiri, { x: geser, rotate: s.tilt, scale: s.skala, opacity: 0 });
      utils.set(kanan, {
        x: -geser,
        rotate: -s.tilt,
        scale: s.skala,
        opacity: 0,
      });
      utils.set(cahaya, { opacity: 0, scale: 0.85 });

      tl = createTimeline({
        defaults: { ease: EASE_CANTING },
        /* Begitu ritual usai, kayon turun ke belakang konten. */
        onComplete: keBelakangKonten,
      });

      // Kayon muncul dari gelap, menutupi layar
      tl.add(kiri, { opacity: 0.95, duration: d(750) }, 0)
        .add(kanan, { opacity: 0.95, duration: d(750) }, 0)

        // ---- STATE 2a: untilt DULU ----
        .add(kiri, { rotate: 0, duration: d(700) }, d(1000))
        .add(kanan, { rotate: 0, duration: d(700) }, d(1000))

        // ---- STATE 2b: BARU geser ke tepi, tirai memudar bersamaan ----
        .add(
          kiri,
          { x: 0, scale: 1, opacity: s.settle, duration: d(950) },
          d(1700),
        )
        .add(
          kanan,
          { x: 0, scale: 1, opacity: s.settle, duration: d(950) },
          d(1700),
        )
        .add(tirai, { opacity: 0, duration: d(900) }, d(1700))
        // Cahaya dalang terkuak dari balik tirai
        .add(cahaya, { opacity: 0.45, scale: 1, duration: d(900) }, d(1850));

      /* Class "tirai" dilepas begitu anime.js pegang kendali opacity, supaya
         aturan CSS tidak berebut dengan nilai inline. */
      document.documentElement.classList.remove("tirai");
    } catch {
      buka();
      return;
    }

    /* Pengaman lapis 3: kalau timeline tidak selesai pada waktunya, buka paksa.
       Tidak dijalankan saat tab tersembunyi — animasi yang tertunda karena tab
       disembunyikan itu wajar dan harus boleh melanjut saat pengguna kembali. */
    const jaring = window.setTimeout(() => {
      if (tl.completed || document.hidden) return;
      buka();
    }, 4500);

    return () => {
      window.clearTimeout(jaring);
      tl.revert();
    };
  }, [hematGerak]);

  /* --- STATE 3: settle scroll-responsive ---
     Ditulis ke elemen WADAH, sementara timeline menggarap tiap kayon —
     elemen berbeda, jadi tidak saling menimpa transform. */
  useEffect(() => {
    const wadah = wadahRef.current;
    if (!wadah || hematGerak) return;

    const hitung = () => {
      const batas = window.innerHeight * 0.9;
      const mundur = Math.min(1, Math.max(0, window.scrollY / batas));
      wadah.style.setProperty("--mundur", mundur.toFixed(3));
    };

    hitung();
    window.addEventListener("scroll", hitung, { passive: true });
    window.addEventListener("resize", hitung, { passive: true });
    return () => {
      window.removeEventListener("scroll", hitung);
      window.removeEventListener("resize", hitung);
    };
  }, [hematGerak]);

  return (
    <div
      ref={wadahRef}
      aria-hidden="true"
      className="ritual-wadah pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Latar tirai — menutupi hero saat State 1 */}
      <div ref={tiraiRef} className="ritual-tirai absolute inset-0" />

      {/* Cahaya dalang, terkuak saat tirai membuka.
          Dipusatkan pakai mx-auto, BUKAN -translate-x-1/2: anime.js
          menganimasikan scale di sini dan akan menimpa transform apa pun
          yang dipasang lewat kelas Tailwind. */}
      <div
        ref={cahayaRef}
        className="absolute inset-x-0 top-[12%] mx-auto h-[46vh] w-[70vw] max-w-2xl"
        style={{
          background:
            "radial-gradient(ellipse at center, color-mix(in srgb, var(--color-prada) 22%, transparent) 0%, transparent 68%)",
        }}
      />

      {/* Kayon. Posisi di sini = STATE 3, sekaligus tampilan tanpa JS.
          Dipusatkan vertikal lewat top+height, bukan -translate-y-1/2, dengan
          alasan yang sama seperti di atas.

          Rasio gambar gunungan ~0,8 (lebar : tinggi), jadi TINGGI menentukan
          LEBAR. Di layar sempit tinggi 78% menghasilkan lebar ~455px — dua
          kayon selebar itu bertemu di tengah dan menutupi layar 390px, bukan
          jadi vignette tepi. Karena itu tinggi diperkecil bertahap dan kayon
          didorong keluar layar lebih jauh, dinyatakan dalam persen lebar
          viewport supaya ikut menyesuaikan di setiap ukuran. */}
      <div
        ref={kiriRef}
        className="ritual-kayon absolute top-[22%] -left-[60%] h-[44%] sm:top-[16%] sm:-left-[34%] sm:h-[58%] md:top-[13%] md:-left-[24%] md:h-[70%] lg:top-[11%] lg:-left-[12%] lg:h-[78%]"
      >
        <Gunungan sisi="kiri" gambar={gambar} className="h-full w-auto" />
      </div>
      <div
        ref={kananRef}
        className="ritual-kayon absolute top-[22%] -right-[60%] h-[44%] sm:top-[16%] sm:-right-[34%] sm:h-[58%] md:top-[13%] md:-right-[24%] md:h-[70%] lg:top-[11%] lg:-right-[12%] lg:h-[78%]"
      >
        <Gunungan sisi="kanan" gambar={gambar} className="h-full w-auto" />
      </div>
    </div>
  );
}
