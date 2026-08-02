"use client";

/**
 * Slider kondisi ruang.
 *
 * Sengaja memakai <input type="range"> native, bukan Draggable custom:
 * keyboard (panah, Home/End, PageUp/PageDown), screen reader, dan gestur touch
 * sudah didapat gratis dan benar. Brief §5 mewajibkan demo keyboard-accessible,
 * bukan hanya bisa di-drag mouse/touch.
 *
 * Tinggi input 44px penuh sebagai area sentuh, sementara track tipis secara
 * visual. Penanda ambang acuan ditampilkan di posisi nilai ideal.
 */
export function SliderKondisi({
  id,
  label,
  nilai,
  min,
  max,
  step,
  satuan,
  ideal,
  labelIdeal,
  onUbah,
}: {
  id: string;
  label: string;
  nilai: number;
  min: number;
  max: number;
  step: number;
  satuan: string;
  ideal: number;
  labelIdeal: string;
  onUbah: (n: number) => void;
}) {
  const persen = ((nilai - min) / (max - min)) * 100;
  const persenIdeal = ((ideal - min) / (max - min)) * 100;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm font-medium text-mori">
          {label}
        </label>
        <output
          htmlFor={id}
          className="font-mono text-xl text-mori tabular-nums"
        >
          {nilai.toLocaleString("id-ID")}
          <span className="ml-1 text-xs text-mori-redup">{satuan}</span>
        </output>
      </div>

      <div className="relative mt-1">
        {/* Penanda ambang acuan — menghubungkan demo ke standar di section
            Nyanting, bukan angka yang muncul entah dari mana. */}
        <span
          aria-hidden="true"
          className="absolute top-1/2 z-0 h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-mori/45"
          style={{ left: `calc(${persenIdeal}% )` }}
        />
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={nilai}
          onChange={(e) => onUbah(Number(e.target.value))}
          aria-valuetext={`${nilai.toLocaleString("id-ID")} ${satuan}`}
          aria-describedby={`${id}-ambang`}
          className="slider-batik relative z-10"
          style={{ ["--pct" as string]: `${persen}%` }}
        />
      </div>

      <p id={`${id}-ambang`} className="mt-0.5 font-mono text-[11px] text-mori-redup">
        {labelIdeal}
      </p>
    </div>
  );
}
