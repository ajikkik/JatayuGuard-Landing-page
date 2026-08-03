"use client";

import { useRef, useState } from "react";
import { CheckCircleIcon, WarningCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { CTA } from "@/lib/site";

/**
 * Formulir institusional — jalur kedua di samping WhatsApp (brief §6.2).
 *
 * Audiens institusional sering butuh jejak komunikasi formal, jadi formulir ini
 * bukan pengganti WhatsApp melainkan pendamping.
 *
 * Yang dijaga di sini:
 *  - label terlihat, bukan placeholder saja
 *  - galat muncul TEPAT di bawah field-nya, bukan menumpuk di atas
 *  - setelah submit gagal, fokus otomatis pindah ke field bermasalah pertama
 *  - status submit diumumkan lewat aria-live tanpa merebut fokus
 *  - tinggi input ≥44px untuk target sentuh
 *  - honeypot tersembunyi dari mata DAN screen reader, tidak kena tab
 */

type Status = "diam" | "mengirim" | "berhasil" | "gagal";

const URUTAN = ["nama", "institusi", "email", "pesan"] as const;

export function FormulirInstitusi() {
  const [status, setStatus] = useState<Status>("diam");
  const [galat, setGalat] = useState<Record<string, string>>({});
  const [pesanGalat, setPesanGalat] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function kirim(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "mengirim") return;

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("mengirim");
    setGalat({});
    setPesanGalat("");

    try {
      const res = await fetch("/api/kontak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const hasil = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus("berhasil");
        form.reset();
        return;
      }

      setStatus("gagal");
      if (hasil.galat) {
        setGalat(hasil.galat);
        /* Fokus ke field bermasalah pertama sesuai urutan visual, supaya
           pengguna keyboard & screen reader tidak perlu mencari sendiri. */
        const pertama = URUTAN.find((n) => hasil.galat[n]);
        if (pertama) {
          requestAnimationFrame(() => {
            form.querySelector<HTMLElement>(`[name="${pertama}"]`)?.focus();
          });
        }
      } else {
        setPesanGalat(hasil.pesan ?? "Pesan gagal terkirim. Coba lagi.");
      }
    } catch {
      setStatus("gagal");
      setPesanGalat(
        "Tidak bisa menghubungi server. Periksa koneksi Anda, atau hubungi kami lewat WhatsApp.",
      );
    }
  }

  if (status === "berhasil") {
    return (
      <div
        className="kaca-terang rounded-kartu border-lumut/40 p-7"
        role="status"
      >
        <CheckCircleIcon
          size={26}
          weight="regular"
          aria-hidden="true"
          className="text-lumut"
        />
        <p className="mt-4 font-medium text-malam">Permintaan Anda terkirim.</p>
        <p className="mt-2 text-sm text-malam-redup">
          Kami balas ke email Anda dalam 1×24 jam. Kalau butuh lebih cepat,
          hubungi kami lewat WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => setStatus("diam")}
          className="mt-5 cursor-pointer text-sm font-medium text-malam underline underline-offset-4"
        >
          Kirim permintaan lain
        </button>
      </div>
    );
  }

  const mengirim = status === "mengirim";

  return (
    <form ref={formRef} onSubmit={kirim} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field
        nama="nama"
        label="Nama"
        autoComplete="name"
        galat={galat.nama}
        nonaktif={mengirim}
      />
      <Field
        nama="institusi"
        label="Institusi"
        autoComplete="organization"
        galat={galat.institusi}
        nonaktif={mengirim}
      />
      <Field
        nama="email"
        label="Email"
        type="email"
        inputMode="email"
        autoComplete="email"
        bantuan="Kami balas ke alamat ini dalam 1×24 jam."
        galat={galat.email}
        nonaktif={mengirim}
        className="sm:col-span-2"
      />

      <div className="sm:col-span-2">
        <label htmlFor="pesan" className="block text-sm font-medium text-malam">
          Pesan
        </label>
        <textarea
          id="pesan"
          name="pesan"
          rows={4}
          disabled={mengirim}
          aria-describedby="pesan-bantuan"
          /* isian-kaca = permukaan yang sama persis dengan kartu paket
             institusi di atasnya (lihat globals.css). Kalau diubah, ubah juga
             di komponen Field di bawah supaya keempat field tetap seragam. */
          className="isian-kaca mt-2 w-full rounded-kartu border border-garis-input px-3.5 py-2.5 text-malam disabled:opacity-50"
        />
        <p id="pesan-bantuan" className="mt-1.5 text-xs text-malam-redup">
          Jumlah unit, nama institusi, atau kebutuhan procurement lain.
        </p>
      </div>

      {/* Honeypot — disembunyikan dari mata DAN screen reader, tidak kena tab. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="perusahaan-alt">Jangan diisi</label>
        <input
          id="perusahaan-alt"
          name="perusahaan-alt"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={mengirim}
          className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-kartu bg-malam px-7 font-medium text-mori transition-colors duration-200 hover:bg-malam/85 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {mengirim && (
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-mori/30 border-t-mori"
            />
          )}
          {mengirim ? "Mengirim…" : "Kirim permintaan"}
        </button>

        {/* Diumumkan ke screen reader tanpa merebut fokus. */}
        <p aria-live="polite" className="sr-only">
          {mengirim ? "Sedang mengirim permintaan." : ""}
        </p>

        {pesanGalat && (
          <p
            role="alert"
            className="mt-4 flex items-start gap-2 text-sm text-soga"
          >
            <WarningCircleIcon
              size={18}
              weight="fill"
              aria-hidden="true"
              className="mt-0.5 shrink-0"
            />
            <span>
              {pesanGalat}{" "}
              <a
                href={CTA.institusi.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium underline underline-offset-4"
              >
                Hubungi lewat WhatsApp
              </a>
            </span>
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  nama,
  label,
  bantuan,
  galat,
  nonaktif,
  className = "",
  ...props
}: {
  nama: string;
  label: string;
  bantuan?: string;
  galat?: string;
  nonaktif?: boolean;
  className?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const idBantuan = bantuan ? `${nama}-bantuan` : undefined;
  const idGalat = galat ? `${nama}-galat` : undefined;

  return (
    <div className={className}>
      <label htmlFor={nama} className="block text-sm font-medium text-malam">
        {label}
        <span className="ml-1 text-soga" aria-hidden="true">
          *
        </span>
      </label>
      <input
        id={nama}
        name={nama}
        required
        disabled={nonaktif}
        aria-invalid={galat ? true : undefined}
        aria-describedby={[idGalat, idBantuan].filter(Boolean).join(" ") || undefined}
        /* min-h 44px → target sentuh.
           border-garis-input (3.81:1), BUKAN garis-terang (1.15:1): batas
           input adalah komponen antarmuka, bukan divider. Lihat catatan token
           di globals.css. Permukaannya isian-kaca; border yang mengerjakan
           keterbacaan. Samakan dengan textarea di atas kalau diubah. */
        className={`isian-kaca mt-2 min-h-11 w-full rounded-kartu border px-3.5 py-2.5 text-malam disabled:opacity-50 ${
          galat ? "border-soga" : "border-garis-input"
        }`}
        {...props}
      />
      {/* Galat tepat di bawah field-nya, bukan menumpuk di atas formulir. */}
      {galat && (
        <p id={idGalat} className="mt-1.5 text-xs font-medium text-soga">
          {galat}
        </p>
      )}
      {bantuan && !galat && (
        <p id={idBantuan} className="mt-1.5 text-xs text-malam-redup">
          {bantuan}
        </p>
      )}
    </div>
  );
}
