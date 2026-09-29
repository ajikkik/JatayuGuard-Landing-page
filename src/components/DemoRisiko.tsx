"use client";

import { useState } from "react";
import { LightbulbIcon, SpeakerHighIcon } from "@phosphor-icons/react/dist/ssr";
import { DEMO, LEMARI, desimal, type Lemari } from "@/lib/konten";
import { hitungBri, type Ambang } from "@/lib/risiko";
import { StatusPil } from "./StatusPil";

type Keadaan = { suhu: number; rh: number; uv: number; ambang: Ambang; preset: Lemari["id"] | null };

function dariLemari(l: Lemari): Keadaan {
  return { ...l.baca, uv: l.baca.uv ?? 0, ambang: l.ambang, preset: l.id };
}

/* Server merender keadaan Lemari Barat, jadi tanpa JS pun hasilnya tampil. */
const AWAL = dariLemari(LEMARI[0]);

const SLIDER = [
  { kunci: "suhu", label: "Suhu", min: 15, max: 40, step: 0.1, tulis: (n: number) => `${desimal(n)}°C` },
  { kunci: "rh", label: "Kelembapan", min: 30, max: 95, step: 0.1, tulis: (n: number) => `${desimal(n)}%` },
  { kunci: "uv", label: "Indeks UV", min: 0, max: 4, step: 0.01, tulis: (n: number) => desimal(n, 2) },
] as const;

const BOBOT = { suhu: 30, rh: 35, uv: 35 } as const;

export function DemoRisiko() {
  const [k, setK] = useState<Keadaan>(AWAL);
  const { nilai, status, skor, dominan } = hitungBri(k, k.ambang);
  const teks = DEMO.status[status];

  return (
    <div className="bayang grid overflow-hidden rounded-kartu border border-garis bg-permukaan lg:grid-cols-2">
      {/* ---- Kontrol ---- */}
      <div className="order-2 p-6 sm:p-8 lg:order-1">
        <h3 className="text-xl font-semibold">{DEMO.judul}</h3>
        <p className="mt-2 text-tinta-redup">{DEMO.keterangan}</p>

        <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label={DEMO.labelPreset}>
          {LEMARI.map((l) => (
            <button
              key={l.id}
              type="button"
              aria-pressed={k.preset === l.id}
              onClick={() => setK(dariLemari(l))}
              className="min-h-11 cursor-pointer rounded-tombol border-[1.5px] border-garis-input px-4 text-sm font-semibold transition-colors duration-150 hover:border-tinta aria-pressed:border-nila aria-pressed:bg-nila aria-pressed:text-di-atas-nila"
            >
              Lemari {l.pendek}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-5">
          {SLIDER.map((s) => (
            <div key={s.kunci}>
              <div className="flex items-baseline justify-between gap-3">
                <label htmlFor={`slider-${s.kunci}`} className="font-medium">
                  {s.label}
                </label>
                <output htmlFor={`slider-${s.kunci}`} className="font-mono font-medium tabular-nums">
                  {s.tulis(k[s.kunci])}
                </output>
              </div>
              <input
                id={`slider-${s.kunci}`}
                type="range"
                min={s.min}
                max={s.max}
                step={s.step}
                value={k[s.kunci]}
                onChange={(e) => setK({ ...k, [s.kunci]: Number(e.target.value), preset: null })}
                className="slider"
              />
              <p className="text-sm text-tinta-redup">ambang {s.tulis(k.ambang[s.kunci])}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ---- Hasil ---- */}
      <div className="order-1 border-b border-garis bg-kain-2 p-6 sm:p-8 lg:order-2 lg:border-b-0 lg:border-l">
        <div className="flex items-end justify-between gap-4">
          <p>
            <span className="block text-sm font-medium text-tinta-redup">Batik Risk Index</span>
            <span className="font-mono text-7xl font-medium leading-none tabular-nums">{nilai}</span>
          </p>
          <StatusPil status={status} />
        </div>

        {/* Skala 0-100 dengan tiga zona; penanda menunjuk nilai. */}
        <div className="relative mt-8" aria-hidden="true">
          <div className="flex h-3 overflow-hidden rounded-full">
            <span className="latar-aman w-[35%]" />
            <span className="latar-waspada w-[35%]" />
            <span className="latar-bahaya flex-1" />
          </div>
          <div
            className="absolute inset-x-0 -top-1.5 transition-transform duration-300 ease-jg"
            style={{ transform: `translateX(${nilai}%)` }}
          >
            <span className="absolute h-6 w-1.5 -translate-x-1/2 rounded-full bg-tinta" />
          </div>
          <div className="mt-2 flex text-xs text-tinta-redup">
            <span className="w-[35%]">0 aman</span>
            <span className="w-[35%]">35 waspada</span>
            <span className="flex-1">70 bahaya</span>
          </div>
        </div>

        <dl className="mt-7 grid grid-cols-3 gap-3 text-sm">
          {(["suhu", "rh", "uv"] as const).map((f) => (
            <div key={f}>
              <dt className="text-tinta-redup">{DEMO.namaFaktor[f]}</dt>
              <dd>
                <span className="font-mono text-lg font-medium tabular-nums">{skor[f]}</span>
                <span className="text-tinta-redup"> dari {BOBOT[f]}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-7 grid gap-3 border-t border-garis pt-6">
          <p aria-live="polite" className="font-medium">
            <span className="sr-only">
              Nilai {nilai}, status {teks.label}.{" "}
            </span>
            {teks.teks}
          </p>
          <p className="flex gap-2.5 text-tinta-redup">
            <SpeakerHighIcon size={20} aria-hidden="true" className="mt-0.5 shrink-0" />
            {teks.buzzer}
          </p>
          {status !== "aman" && dominan && (
            <p className="flex gap-2.5 text-tinta-redup">
              <LightbulbIcon size={20} aria-hidden="true" className="mt-0.5 shrink-0" />
              <span>
                <span className="font-medium text-tinta">Saran: </span>
                {DEMO.saran[dominan]}
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
