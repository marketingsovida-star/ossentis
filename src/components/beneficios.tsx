import { useState } from "react";
import { Link } from "react-router-dom";
import { Activity, ArrowRight, Bone, ChevronDown, Citrus, Droplets, Layers, Zap } from "lucide-react";
import { Citacao } from "@/components/citacao";

const BS = [
  { zona: "cart", icon: Layers, titulo: "Cartilagem", texto: "O colágeno tipo II não desnaturado é estudado pela interação com o sistema imune intestinal, via tolerância oral.", ativos: "Colágeno tipo II · 1,6 mg", fontes: [1, 2] },
  { zona: "osso", icon: Bone, titulo: "Osso subcondral", texto: "Abaixo da cartilagem, o osso dá sustentação à articulação. A vitamina K auxilia sua manutenção e a D, a absorção de cálcio e fósforo.", ativos: "K2 · 120 µg + D3 · 2.000 UI + magnésio", fontes: [6] },
  { zona: "cart", icon: Citrus, titulo: "Matriz de colágeno", texto: "A vitamina C auxilia na formação do colágeno, que participa da estrutura de ossos e cartilagens.", ativos: "Vitamina C · 100 mg · 100% VD", fontes: [6] },
  { zona: "liquido", icon: Droplets, titulo: "Líquido sinovial", texto: "O ácido hialurônico integra naturalmente o líquido que contribui para a lubrificação das articulações.", ativos: "Ácido hialurônico · 50 mg", fontes: [3] },
  { zona: "liquido", icon: Activity, titulo: "Sinóvia", texto: "A membrana sinovial reveste a articulação. A curcumina é investigada em estudos de sintomas articulares; o MSM fornece enxofre orgânico.", ativos: "Curcumina · 130 mg + MSM · 100 mg", fontes: [4] },
  { zona: "musculo", icon: Zap, titulo: "Músculos", texto: "A musculatura contribui para a estabilidade do joelho. Vitamina D e magnésio auxiliam no funcionamento muscular.", ativos: "Vitamina D3 + magnésio · 63 mg", fontes: [6] },
];

const FEMUR = "M150 0V150C150 200 90 205 88 255C87 300 130 318 165 308C185 302 190 285 200 285C210 285 215 302 235 308C270 318 313 300 312 255C310 205 250 200 250 150V0Z";
const TIBIA = "M96 362C96 344 120 342 160 347C185 349 190 338 200 338C210 338 215 349 240 347C280 342 304 344 304 362C304 410 250 430 248 480L246 600H154L152 480C150 430 96 410 96 362Z";


/** Um tópico por vez: texto legível e destaque da região correspondente no joelho. */
export function Beneficios() {
  const [selecionado, setSelecionado] = useState(1);
  const zona = BS[selecionado].zona;
  const z = (nome: string) => ({ className: `zona z-${nome} ${zona === nome ? "on" : ""}`, onClick: () => setSelecionado(BS.findIndex((b) => b.zona === nome)) });

  const card = (i: number) => {
    const { icon: I, titulo, texto, ativos, fontes } = BS[i];
    const on = selecionado === i;
    return (
      <li key={titulo} className={`rounded-2xl border bg-white transition-[border-color,box-shadow] duration-300 ${on ? "border-vivo shadow-lg shadow-vivo/10" : "border-prof/15"}`}>
        <button aria-expanded={on} aria-controls={`tecido-${i}`} onClick={() => setSelecionado(i)}
          className="flex w-full items-center gap-3 rounded-2xl p-5 text-left sm:gap-4 sm:p-6">
            <span className={`grid size-11 shrink-0 place-items-center rounded-xl transition-colors duration-300 ${on ? "bg-vivo text-white" : "bg-vivo/10 text-vivo"}`}><I className="size-5.5" strokeWidth={1.7} aria-hidden /></span>
            <span className="min-w-0 flex-1"><span className="block text-xl font-bold leading-tight sm:text-2xl">{titulo}</span><span className="mt-2 block text-base font-semibold leading-snug text-vivo sm:text-lg">{ativos}</span></span>
            <ChevronDown className={`size-5 shrink-0 text-vivo transition-transform ${on ? "rotate-180" : ""}`} aria-hidden />
        </button>
        <div id={`tecido-${i}`} hidden={!on} className="px-5 pb-6 sm:px-6 sm:pl-[5.75rem]">
          <p className="text-lg leading-relaxed text-suave">{texto}</p>
          <p className="mt-4 text-base text-suave">Fontes<Citacao fontes={fontes} /></p>
        </div>
      </li>
    );
  };

  return (
    <section id="beneficios" className="flex scroll-mt-14 items-center px-5 py-14 sm:px-8 sm:py-20" aria-labelledby="t-ben">
      <div className="mx-auto w-full max-w-[76rem]">
        <h2 id="t-ben" className="text-center text-balance text-3xl font-bold leading-tight tracking-tight sm:text-[2.6rem]">Da cartilagem ao osso: <span className="text-vivo">cada tecido importa</span></h2>
        <p className="mx-auto mt-3 max-w-[42em] text-center text-lg leading-relaxed text-suave">A articulação funciona como um conjunto. Conheça os tecidos envolvidos no movimento e os fundamentos dos ativos presentes na fórmula.</p>

        <div className="mt-10 grid items-start gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div className="rounded-3xl border border-prof/10 bg-white/55 p-6 sm:p-8 lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-lg font-semibold">Anatomia do joelho</p><p className="rounded-full bg-vivo/8 px-4 py-1.5 text-base font-semibold text-vivo">{BS[selecionado].titulo}</p></div>
            <svg viewBox="20 70 360 450" role="img" aria-label={`Ilustração de um joelho com destaque para ${BS[selecionado].titulo.toLowerCase()}`} className="mx-auto mt-5 h-72 w-auto max-w-full sm:h-[26rem] lg:h-auto lg:w-full" style={{ mask: "linear-gradient(transparent, #000 12%, #000 88%, transparent)" }}>
              <path className="z-pele" d="M62 0C66 110 26 190 34 290C40 390 74 450 80 600H320C326 450 360 390 366 290C374 190 334 110 338 0Z" />
            <path {...z("musculo")} d="M96 0C100 120 52 200 54 300C56 390 96 440 104 600H296C304 440 344 390 346 300C348 200 300 120 304 0Z" />
            <ellipse {...z("liquido")} cx="200" cy="322" rx="134" ry="72" />
            <g {...z("osso")}><path d={FEMUR} /><path d={TIBIA} /></g>
            <g {...z("cart")}>
              <path d="M91 264C93 302 132 316 165 307C185 301 190 286 200 286C210 286 215 301 235 307C268 316 307 302 309 264" />
              <path d="M102 356C108 346 130 345 160 349C185 351 190 341 200 341C210 341 215 351 240 349C270 345 292 346 298 356" />
            </g>
          
            </svg>
          </div>
          <ul className="grid gap-3 sm:gap-4" aria-label="Tecidos da articulação e seus fundamentos">
            {BS.map((_, i) => card(i))}
          </ul>
        </div>

        <Link to="/#comprar" className="brilho mx-auto mt-9 flex w-full items-center justify-center gap-3 rounded-md bg-vivo px-8 py-4 text-center text-lg font-semibold leading-tight text-white lg:max-w-xl">Quero cuidar dos ossos e articulações <ArrowRight className="size-5 shrink-0" /></Link>
      </div>
    </section>
  );
}
