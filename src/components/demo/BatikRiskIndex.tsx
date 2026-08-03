"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createAnimatable, animate } from "animejs";
import type { AnimatableObject } from "animejs";
import { DURASI, EASE_CANTING } from "@/lib/gerak";
import {
  AWAL,
  RENTANG,
  WARNA,
  campurHex,
  hitungRisiko,
  type Status,
} from "@/lib/risiko";
import { useHematGerak } from "@/lib/useHematGerak";
import { MotifKain } from "./MotifKain";
import { SliderKondisi } from "./SliderKondisi";

/**
 * SIGNATURE ELEMENT — Batik Risk Index.
 *
 * Pembagian tugas animasi:
 *  - createAnimatable  → nilai indeks yang di-update terus-menerus saat drag.
 *    Satu instance dibuat sekali, lalu di-set imperatif. Tidak ada animasi baru
 *    yang dibuat per event input, jadi drag tetap ringan.
 *  - animate()         → koreografi diskret: pill status saat berpindah level,
 *    dan getaran halus "retak" saat masuk BAHAYA.
 *
 * Semua nilai visual ditulis sebagai CSS custom property ke SATU elemen
 * pembungkus, jadi loop render tidak menyentuh React sama sekali. React hanya
 * mengurus nilai slider dan label status yang berubah jarang.
 *
 * Easing memakai kurva --ease-canting yang sama dengan design token.
 */

/** Ambang kemunculan tiap garis retak (indeks 0–100). */
const MULAI_RETAK = [22, 34, 46, 58, 70, 82];
const RENTANG_RETAK = 26;

/* Titik akhir scrub scroll. Diverifikasi lewat hitungRisiko:
   24°C/72%RH → indeks 7 (AMAN), 34°C/90%RH → indeks 77 (BAHAYA),
   melewati WASPADA di tengah. Itu busur penuh yang ingin ditunjukkan. */
const AKHIR_SCRUB = { suhu: 34, rh: 90 } as const;

export function BatikRiskIndex({ gambarKain }: { gambarKain?: string | null }) {
  const [suhu, setSuhu] = useState<number>(AWAL.suhu);
  const [rh, setRh] = useState<number>(AWAL.rh);

  const hasil = hitungRisiko(suhu, rh);

  /* Status disimpan terpisah supaya koreografi hanya jalan saat level benar-
     benar berpindah, bukan tiap kali indeks bergeser satu angka. */
  const [status, setStatus] = useState<Status>(hasil.status);

  const hematGerak = useHematGerak();

  const panelRef = useRef<HTMLDivElement>(null);
  const angkaRef = useRef<HTMLParagraphElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const kainRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<AnimatableObject | null>(null);
  const statusRef = useRef<Status>(hasil.status);
  /* Indeks terkini disimpan di ref supaya efek init tidak perlu bergantung
     padanya (dan ikut membuat ulang animatable tiap geseran slider). */
  const indeksRef = useRef(hasil.indeks);

  /** Tulis seluruh state visual ke satu elemen. Dipanggil tiap frame. */
  const terapkan = useCallback((indeks: number) => {
    const panel = panelRef.current;
    if (!panel) return;

    const t = indeks / 100;

    panel.style.setProperty("--motif", campurHex(WARNA.motif.aman, WARNA.motif.bahaya, t));
    panel.style.setProperty("--kain", campurHex(WARNA.kain.aman, WARNA.kain.bahaya, t));
    panel.style.setProperty("--retak-warna", WARNA.motif.bahaya);
    /* Motif kehilangan sedikit ketegasan saat kondisi memburuk — "tidak rapi
       lagi", sesuai narasi brief §5. */
    panel.style.setProperty("--motif-op", String(1 - t * 0.3));
    panel.style.setProperty("--retak-op", String(Math.min(0.8, t * 1.8)));

    /* Dipakai versi foto. Empat lapisan supaya kerusakan tetap terbaca baik
       pada foto berwarna maupun motif hitam-putih:
         jenuh   — warna asli memudar (tidak berpengaruh di gambar monokrom)
         kontras — motif kehilangan ketegasan
         tint    — noda Soga menggelapkan area terang (multiply)
         warna   — rona bergeser ke Soga tanpa mengubah terang-gelap (color)
       Batas ditahan supaya motif batik tetap terbaca penuh di indeks 100. */
    panel.style.setProperty("--jenuh", String(1 - t * 0.38));
    panel.style.setProperty("--kontras", String(1 - t * 0.14));
    panel.style.setProperty("--tint", String(t * 0.3));
    panel.style.setProperty("--warna", String(t * 0.62));

    for (let i = 0; i < MULAI_RETAK.length; i++) {
      const p = Math.min(1, Math.max(0, (indeks - MULAI_RETAK[i]) / RENTANG_RETAK));
      /* pathLength=1 → dashoffset 1 berarti tersembunyi, 0 berarti penuh */
      panel.style.setProperty(`--retak-${i}`, String(1 - p));
    }

    if (angkaRef.current) {
      angkaRef.current.textContent = String(Math.round(indeks));
    }
  }, []);

  /* --- Init: satu animatable untuk seluruh masa hidup komponen --- */
  useEffect(() => {
    const awal = indeksRef.current;

    if (hematGerak) {
      /* Reduced motion: tanpa interpolasi sama sekali, langsung ke nilai akhir. */
      terapkan(awal);
      return;
    }

    const nilai = { indeks: awal };
    const anim = createAnimatable(nilai, {
      indeks: { duration: DURASI.sedang, ease: EASE_CANTING },
      onRender: () => terapkan(nilai.indeks),
    });

    animRef.current = anim;
    terapkan(awal);

    return () => {
      anim.revert();
      animRef.current = null;
    };
  }, [hematGerak, terapkan]);

  /* --- Setiap perubahan slider: arahkan ulang animatable --- */
  useEffect(() => {
    indeksRef.current = hasil.indeks;

    if (hematGerak) {
      terapkan(hasil.indeks);
      return;
    }
    animRef.current?.indeks(hasil.indeks);
  }, [hasil.indeks, hematGerak, terapkan]);

  /* --- Koreografi saat level status berpindah --- */
  useEffect(() => {
    if (hasil.status === statusRef.current) return;

    const sebelumnya = statusRef.current;
    statusRef.current = hasil.status;
    setStatus(hasil.status);

    if (hematGerak) return;

    if (pillRef.current) {
      animate(pillRef.current, {
        scale: [0.94, 1],
        opacity: [0.45, 1],
        duration: DURASI.cepat,
        ease: EASE_CANTING,
      });
    }

    /* Getaran halus sekali saat kain benar-benar masuk kondisi bahaya —
       motion yang membuktikan perubahan, bukan menghias. */
    if (hasil.status === "bahaya" && sebelumnya !== "bahaya" && kainRef.current) {
      animate(kainRef.current, {
        x: [0, -3, 2.5, -1.5, 0],
        duration: 420,
        ease: "outQuad",
      });
    }
  }, [hasil.status, hematGerak]);

  /* --- Scrub scroll: kain memburuk sendiri saat demo tertahan di layar ---

     INI SATU-SATUNYA ALASAN GSAP ADA DI PROYEK INI. anime.js v4 sanggup
     mengerjakan semua animasi lain di halaman, tapi ia tidak punya pin —
     menahan section di layar sementara isinya berjalan mengikuti scroll.

     Kendali diserahkan ke pengguna begitu ia menyentuh slider: scrub berhenti
     menimpa nilai, pin dibiarkan selesai sendiri. Mematikan ScrollTrigger di
     tengah jalan akan mencabut spacer pin dan membuat halaman melompat. */
  const dikuasaiPengguna = useRef(false);
  const ambilAlih = useCallback(() => {
    dikuasaiPengguna.current = true;
  }, []);

  useEffect(() => {
    if (hematGerak) return;
    const panel = panelRef.current;
    const sasaran = panel?.closest<HTMLElement>("[data-pin-demo]");
    if (!panel || !sasaran) return;

    let bersihkan = () => {};
    let batal = false;

    /* Impor dinamis: GSAP tidak ikut bundle awal, jadi LCP hero tidak
       menanggung biayanya. */
    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (batal) return;
      gsap.registerPlugin(ScrollTrigger);

      /* Lenis menggerakkan posisi scroll asli dokumen, jadi ScrollTrigger
         hanya perlu diberi tahu kapan harus membaca ulang — bukan
         scrollerProxy penuh. */
      const { langgananLenis } = await import("@/lib/lenis");
      if (batal) return;
      const lepasLenis = langgananLenis((lenis) => {
        lenis?.on("scroll", ScrollTrigger.update);
      });

      /* Pin hanya di layar lebar. Di ponsel demo sudah setinggi layar dan
         menahannya lagi membuat pengguna merasa scroll-nya macet. */
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const nilai = { maju: 0 };
        /* Anotasi eksplisit: AWAL memakai `as const`, jadi tanpa ini keduanya
           terbaca sebagai tipe literal 24 dan 72, bukan number. */
        let suhuTerakhir: number = AWAL.suhu;
        let rhTerakhir: number = AWAL.rh;

        const st = ScrollTrigger.create({
          trigger: sasaran,
          start: "center center",
          end: "+=90%",
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          animation: gsap.to(nilai, { maju: 1, ease: "none" }),
          /* Kendali dikembalikan begitu demo benar-benar keluar layar.
             Tanpa ini `dikuasaiPengguna` sekali disetel tidak pernah pulih:
             pengunjung yang iseng menggeser slider di detik pertama kehilangan
             koreografi utama section ini selamanya, termasuk kalau ia scroll
             balik ke atas untuk menontonnya lagi. Reset hanya di tepi, bukan
             saat masih terlihat, supaya scrub tidak pernah merebut slider dari
             tangan yang sedang memegangnya. */
          onLeave: () => {
            dikuasaiPengguna.current = false;
          },
          onLeaveBack: () => {
            dikuasaiPengguna.current = false;
          },
          onUpdate: () => {
            if (dikuasaiPengguna.current) return;
            const p = nilai.maju;

            /* Dibulatkan ke step slider supaya setState hanya terpanggil saat
               nilainya benar-benar berpindah — bukan tiap frame. Loop render
               visual tetap milik anime.js lewat createAnimatable. */
            const s =
              Math.round(
                (AWAL.suhu + (AKHIR_SCRUB.suhu - AWAL.suhu) * p) /
                  RENTANG.suhu.step,
              ) * RENTANG.suhu.step;
            const r =
              Math.round(
                (AWAL.rh + (AKHIR_SCRUB.rh - AWAL.rh) * p) / RENTANG.rh.step,
              ) * RENTANG.rh.step;

            if (s !== suhuTerakhir) {
              suhuTerakhir = s;
              setSuhu(s);
            }
            if (r !== rhTerakhir) {
              rhTerakhir = r;
              setRh(r);
            }
          },
        });

        return () => st.kill();
      });

      bersihkan = () => {
        lepasLenis();
        mm.revert();
      };
    })();

    return () => {
      batal = true;
      bersihkan();
    };
  }, [hematGerak]);

  const warnaStatus = WARNA.teks[status];

  return (
    <div
      ref={panelRef}
      className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-12"
    >
      {/* Kain didahulukan di mobile: saat jempol menekan slider di bawah, kain
          tetap terlihat penuh. Di desktop kontrol pindah ke kiri. */}
      <div ref={kainRef} className="order-1 lg:order-2 will-change-transform">
        <MotifKain className="w-full rounded-kartu" gambar={gambarKain} />
        <p className="mt-3 text-center font-mono text-[11px] text-mori-redup">
          {gambarKain
            ? "Simulasi kerusakan pada kain asli, mengikuti nilai di samping"
            : "Motif parang bereaksi langsung terhadap nilai di samping"}
        </p>
      </div>

      <div className="order-2 lg:order-1">
        {/* --- Indeks --- */}
        <div className="flex items-end gap-5">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-mori-redup uppercase">
              Batik Risk Index
            </p>
            <p
              ref={angkaRef}
              className="font-mono text-6xl leading-none tabular-nums sm:text-7xl"
              style={{ color: warnaStatus }}
            >
              {hasil.indeks}
            </p>
          </div>
          <div
            ref={pillRef}
            className="mb-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs tracking-[0.16em]"
            style={{ color: warnaStatus, borderColor: warnaStatus }}
          >
            {hasil.label}
          </div>
        </div>

        {/* Perubahan status diumumkan ke screen reader tanpa merebut fokus. */}
        <p aria-live="polite" className="sr-only">
          Status risiko {hasil.label}, indeks {hasil.indeks} dari 100.
        </p>

        <p className="mt-5 min-h-[4.5rem] max-w-md text-sm text-pretty text-mori-redup">
          {hasil.catatan}
        </p>

        {/* --- Kontrol --- */}
        <div className="mt-8 space-y-7">
          <SliderKondisi
            id="demo-suhu"
            label="Suhu ruang"
            nilai={suhu}
            min={RENTANG.suhu.min}
            max={RENTANG.suhu.max}
            step={RENTANG.suhu.step}
            satuan={RENTANG.suhu.satuan}
            ideal={RENTANG.suhu.ideal}
            labelIdeal={`Ambang acuan ${RENTANG.suhu.ideal}${RENTANG.suhu.satuan}`}
            onUbah={(n) => {
              ambilAlih();
              setSuhu(n);
            }}
          />
          <SliderKondisi
            id="demo-rh"
            label="Kelembaban relatif"
            nilai={rh}
            min={RENTANG.rh.min}
            max={RENTANG.rh.max}
            step={RENTANG.rh.step}
            satuan={RENTANG.rh.satuan}
            ideal={RENTANG.rh.ideal}
            labelIdeal={`Ambang acuan ${RENTANG.rh.ideal}${RENTANG.rh.satuan}`}
            onUbah={(n) => {
              ambilAlih();
              setRh(n);
            }}
          />
        </div>

        <p className="mt-7 border-t border-mori/15 pt-5 text-xs text-mori-redup">
          Perangkat sesungguhnya juga membaca intensitas cahaya lewat sensor LDR
          sebagai variabel ketiga. Demo ini menyederhanakannya ke dua variabel
          yang paling menentukan.
        </p>
      </div>
    </div>
  );
}
