"use client";

import { useRef, useState } from "react";
import { CheckCircleIcon, WarningCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { CTA } from "@/lib/site";

/**
 * Formulir penawaran institusi (/institusi#penawaran), jalur formal di samping WhatsApp.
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

export function FormulirPenawaran() {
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
        className="rounded-kartu border border-garis bg-permukaan p-7"
        role="status"
      >
        <CheckCircleIcon
          size={26}
          weight="regular"
          aria-hidden="true"
          className="text-aman"
        />
        <p className="mt-4 font-medium text-tinta">Permintaan Anda terkirim.</p>
        <p className="mt-2 text-sm text-tinta-redup">
          Kami balas ke email Anda dalam 1×24 jam. Kalau butuh lebih cepat,
          hubungi kami lewat WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => setStatus("diam")}
          className="mt-5 cursor-pointer text-sm font-medium text-tinta underline underline-offset-4"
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
        <label htmlFor="pesan" className="block text-sm font-medium text-tinta">
          Pesan
        </label>
        <textarea
          id="pesan"
          name="pesan"
          rows={4}
          disabled={mengirim}
          aria-describedby="pesan-bantuan"
          /* Samakan dengan komponen Field di bawah supaya keempat field seragam. */
          className="mt-2 w-full rounded-tombol bg-permukaan border border-garis-input px-3.5 py-2.5 text-tinta disabled:opacity-50"
        />
        <p id="pesan-bantuan" className="mt-1.5 text-xs text-tinta-redup">
          Jumlah unit, nama institusi, atau kebutuhan procurement lain.
        </p>
      </div>

      {/* Honeypot: disembunyikan dari mata DAN screen reader, tidak kena tab. */}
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
          className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-tombol bg-nila px-7 font-semibold text-di-atas-nila transition-colors duration-150 hover:bg-nila-tekan disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {mengirim && (
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-di-atas-nila/30 border-t-di-atas-nila"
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
            className="mt-4 flex items-start gap-2 text-sm text-bahaya"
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
                href={CTA.whatsapp.href}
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
      <label htmlFor={nama} className="block text-sm font-medium text-tinta">
        {label}
        <span className="ml-1 text-bahaya" aria-hidden="true">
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
        /* min-h 48px → target sentuh. Batas memakai garis-input (≥3:1),
           bukan garis: batas input komponen antarmuka, bukan pemisah.
           Samakan dengan textarea di atas kalau diubah. */
        className={`mt-2 min-h-12 w-full rounded-tombol bg-permukaan border px-3.5 py-2.5 text-tinta disabled:opacity-50 ${
          galat ? "border-bahaya" : "border-garis-input"
        }`}
        {...props}
      />
      {/* Galat tepat di bawah field-nya, bukan menumpuk di atas formulir. */}
      {galat && (
        <p id={idGalat} className="mt-1.5 text-xs font-medium text-bahaya">
          {galat}
        </p>
      )}
      {bantuan && !galat && (
        <p id={idBantuan} className="mt-1.5 text-xs text-tinta-redup">
          {bantuan}
        </p>
      )}
    </div>
  );
}
