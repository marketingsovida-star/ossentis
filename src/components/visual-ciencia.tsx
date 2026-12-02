import { Embalagem } from "@/components/embalagem";
import { asset } from "@/data/produtos";

/** Arte anatômica ilustrativa com o mockup oficial preservado em uma camada própria. */
export function VisualCiencia({ className = "", principal = false }: { className?: string; principal?: boolean }) {
  return (
    <div className={`relative isolate overflow-hidden ${className}`}>
      <img
        src={asset("/photos/ciencia-movimento-v3.webp")}
        alt="Representação anatômica ilustrativa de um joelho, com pessoas caminhando ao fundo"
        fetchPriority={principal ? "high" : undefined}
        loading={principal ? "eager" : "lazy"}
        className="absolute inset-0 size-full object-cover object-[82%_center] lg:object-[78%_center]"
      />
      <Embalagem className="absolute bottom-[8%] right-[8%] h-[49%] w-auto max-w-[32%] drop-shadow-xl" />
    </div>
  );
}
