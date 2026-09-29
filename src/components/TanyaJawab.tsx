import { PlusIcon } from "@phosphor-icons/react/dist/ssr";

/** Akordeon <details> native: jalan tanpa JS, bisa dibuka keyboard. */
export function TanyaJawab({ daftar }: { daftar: readonly { t: string; j: string }[] }) {
  return (
    <div className="divide-y divide-garis border-y border-garis">
      {daftar.map((d) => (
        <details key={d.t} className="group">
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 font-semibold">
            {d.t}
            <PlusIcon
              size={20}
              aria-hidden="true"
              className="shrink-0 text-nila transition-transform duration-200 ease-jg group-open:rotate-45"
            />
          </summary>
          <p className="max-w-[65ch] pb-5 text-tinta-redup">{d.j}</p>
        </details>
      ))}
    </div>
  );
}
