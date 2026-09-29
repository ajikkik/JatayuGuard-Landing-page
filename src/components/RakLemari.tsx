import { LEMARI, desimal } from "@/lib/konten";
import { hitungBri } from "@/lib/risiko";
import { StatusPil } from "./StatusPil";

/**
 * Tiga lemari Museum Batik Yogyakarta dalam satu panel, dipisah garis seperti
 * deretan label koleksi. BRI dihitung dari rumus, bukan ditulis tangan.
 */
export function RakLemari() {
  return (
    <ul className="grid divide-y divide-garis rounded-kartu border border-garis bg-permukaan md:grid-cols-3 md:divide-x md:divide-y-0">
      {LEMARI.map((l) => {
        const { nilai, status } = hitungBri({ ...l.baca, uv: l.baca.uv ?? 0 }, l.ambang);
        return (
          <li key={l.id} className="flex flex-col p-6 lg:p-7">
            <h3 className="font-semibold">{l.nama}</h3>
            <dl className="mt-4 grid gap-2 text-sm">
              <Baris label="Suhu" nilai={`${desimal(l.baca.suhu)}°C`} ambang={`${desimal(l.ambang.suhu)}°C`} />
              <Baris label="Kelembapan" nilai={`${desimal(l.baca.rh)}%`} ambang={`${l.ambang.rh}%`} />
              {l.baca.uv !== null && (
                <Baris label="Indeks UV" nilai={desimal(l.baca.uv, 2)} ambang={desimal(l.ambang.uv)} />
              )}
            </dl>
            <div className="mt-auto flex items-end justify-between gap-3 pt-6">
              <p>
                <span className="block text-xs font-medium text-tinta-redup">BRI</span>
                <span className="font-mono text-4xl font-medium tabular-nums">{nilai}</span>
              </p>
              <StatusPil status={status} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Baris({ label, nilai, ambang }: { label: string; nilai: string; ambang: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-tinta-redup">{label}</dt>
      <dd className="text-right">
        <span className="font-mono font-medium tabular-nums">{nilai}</span>
        <span className="ml-2 text-xs text-tinta-redup">ambang {ambang}</span>
      </dd>
    </div>
  );
}
