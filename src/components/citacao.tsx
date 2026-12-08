import { REFERENCIAS } from "@/data/ciencia";

export function Citacao({ fontes }: { fontes: readonly number[] }) {
  return <sup className="ml-1 inline-flex gap-1 align-super text-xs font-semibold leading-none text-vivo">
    {fontes.map((id) => <a key={id} href={`#ref-${id}`} aria-label={`Referência ${id}: ${REFERENCIAS.find((r) => r.id === id)?.autores}`} className="rounded-sm px-0.5 underline decoration-vivo/40 underline-offset-2 hover:decoration-vivo">{id}</a>)}
  </sup>;
}
