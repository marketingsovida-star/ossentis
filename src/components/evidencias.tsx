import { ArrowUpRight, BookOpen, ChevronDown, Droplets, Leaf } from "lucide-react";
import { Citacao } from "@/components/citacao";
import { REFERENCIAS, WOMAC } from "@/data/ciencia";

export function Evidencias() {
  return <section id="evidencias" className="scroll-mt-20 border-t border-prof/10 px-5 py-14 sm:px-8 sm:py-20" aria-labelledby="t-evidencias">
    <div className="mx-auto max-w-[76rem]">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-base font-semibold text-vivo sm:text-lg">Da composição à literatura científica</p>
        <h2 id="t-evidencias" className="mt-3 text-balance text-3xl font-bold leading-tight tracking-tight sm:text-[2.6rem]">Ciência para entender <span className="text-vivo">cada ingrediente</span></h2>
        <p className="mt-5 text-lg leading-relaxed text-suave sm:text-xl">Conheça os resultados dos estudos e como eles ajudam a compreender o papel dos ativos no cuidado articular.</p>
      </div>

      <article className="mt-10 overflow-hidden rounded-2xl border border-prof/15 bg-white sm:mt-12 sm:rounded-3xl">
        <div className="grid gap-9 p-6 sm:p-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:p-10">
          <div>
            <p className="text-base font-semibold text-vivo">Colágeno tipo II não desnaturado</p>
            <h3 className="mt-3 text-balance text-[1.8rem] font-bold leading-tight tracking-tight sm:text-[2.1rem]">Função articular acompanhada por 180 dias</h3>
            <p className="mt-5 text-lg leading-relaxed text-suave">Ensaio multicêntrico, randomizado e duplo-cego com participantes com osteoartrite de joelho, graus 2 ou 3 de Kellgren–Lawrence.<Citacao fontes={[1]} /></p>
            <dl className="mt-7 grid grid-cols-2 gap-5 border-t border-prof/15 pt-6">
              <div><dt className="min-h-12 text-base leading-6 text-suave">Participantes randomizados</dt><dd className="mt-2 text-4xl font-bold tabular-nums text-vivo sm:text-5xl">191</dd></div>
              <div><dt className="min-h-12 text-base leading-6 text-suave">Duração do estudo</dt><dd className="mt-2 text-4xl font-bold tabular-nums text-vivo sm:text-5xl">180 <span className="text-lg">dias</span></dd></div>
            </dl>
          </div>

          <figure className="rounded-2xl bg-gelo p-5 sm:p-7" aria-labelledby="womac-titulo">
            <figcaption id="womac-titulo" className="text-xl font-bold leading-snug sm:text-2xl">Redução do WOMAC total</figcaption>
            <p className="mt-2 text-base leading-relaxed text-suave">O índice avalia dor, rigidez e função física. Uma redução maior representa melhora do escore.</p>
            <ul className="mt-7 space-y-6" aria-label="Variação média em pontos do WOMAC aos 180 dias">
              {WOMAC.map(({ grupo, valor, destaque }) => <li key={grupo}>
                <div className="mb-2 flex items-end justify-between gap-4"><span className={`text-base leading-snug sm:text-lg ${destaque ? "font-semibold" : "text-suave"}`}>{grupo}</span><span className={`shrink-0 text-2xl font-bold tabular-nums sm:text-3xl ${destaque ? "text-vivo" : "text-prof"}`}>−{Math.abs(valor)}</span></div>
                <div className="h-5 rounded-full bg-prof/7" aria-hidden="true"><div className={`h-full rounded-full ${destaque ? "bg-vivo" : "bg-prof/35"}`} style={{ width: `${Math.abs(valor) / 600 * 100}%` }} /></div>
              </li>)}
            </ul>
            <p className="mt-6 border-t border-prof/15 pt-4 text-base leading-relaxed text-suave">Variação média aos 180 dias. Escala: 0 a 600 pontos de redução.</p>
          </figure>
        </div>

        <div className="grid border-t border-prof/15 sm:grid-cols-2">
          <div className="p-6 sm:px-9 lg:px-10"><p className="text-2xl font-bold text-vivo sm:text-3xl">p = 0,002</p><p className="mt-1 text-base text-suave sm:text-lg">UC-II em relação ao placebo</p></div>
          <div className="border-t border-prof/15 p-6 sm:border-l sm:border-t-0 sm:px-9 lg:px-10"><p className="text-2xl font-bold text-vivo sm:text-3xl">p = 0,04</p><p className="mt-1 text-base text-suave sm:text-lg">UC-II em relação à glucosamina + condroitina</p></div>
        </div>
        <details className="group border-t border-prof/15">
          <summary className="flex min-h-18 cursor-pointer list-none items-center justify-between gap-5 px-6 py-5 text-lg font-semibold text-vivo transition-colors hover:bg-gelo sm:px-9 lg:px-10 [&::-webkit-details-marker]:hidden">Doses, método e limites do estudo<ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden /></summary>
          <div className="grid gap-5 px-6 pb-7 text-base leading-relaxed text-suave sm:px-9 sm:text-lg lg:grid-cols-2 lg:gap-9 lg:px-10">
            <div className="space-y-4"><p>O estudo utilizou 40 mg/dia do ingrediente UC-II, fornecendo 1,2 mg de colágeno tipo II não desnaturado. O comparador recebeu 1.500 mg de glucosamina e 1.200 mg de condroitina por dia.</p><p>O Bem Movere declara 1,6 mg de colágeno tipo II não desnaturado por porção; isso não estabelece equivalência com a preparação estudada.</p></div>
            <div className="space-y-4"><p>Fonte do gráfico: Lugo et al., tabela 4, análise ANCOVA; dados no dia 180 de 164 participantes. Em outra análise do artigo, o modelo de medidas repetidas, a diferença em relação à glucosamina + condroitina não foi significativa (p = 0,25).</p><p>Os resultados não demonstram regeneração de cartilagem nem eficácia clínica da fórmula final. Financiamento declarado: InterHealth Nutraceuticals, com vínculos dos autores informados no artigo.</p></div>
          </div>
        </details>
      </article>

      <div className="mt-6 grid gap-6 sm:mt-8 sm:gap-8 lg:grid-cols-2">
        <article className="flex flex-col rounded-2xl border border-prof/15 bg-white p-6 sm:rounded-3xl sm:p-9">
          <div className="flex items-center gap-4"><span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-vivo/8 text-vivo"><Leaf className="size-7" strokeWidth={1.6} aria-hidden /></span><div><p className="text-base font-semibold text-vivo">Meta-análise · 12 estudos</p><h3 className="mt-1 text-2xl font-bold sm:text-3xl">Curcumina<Citacao fontes={[4]} /></h3></div></div>
          <p className="mt-6 text-lg leading-relaxed text-suave">A análise encontrou melhora de dor e função em relação ao placebo em pessoas com osteoartrite. Não mostrou superioridade em relação aos tratamentos ativos comparados.</p>
          <div className="mt-6 grow border-t border-prof/15 pt-5"><h4 className="text-lg font-semibold">Como interpretar</h4><p className="mt-2 text-base leading-relaxed text-suave sm:text-lg">As doses, formulações e resultados variaram entre os estudos. Não é possível atribuir o mesmo efeito aos 130 mg de curcumina do Bem Movere apenas pela presença do ingrediente.</p></div>
        </article>
        <article className="flex flex-col rounded-2xl border border-prof/15 bg-white p-6 sm:rounded-3xl sm:p-9">
          <div className="flex items-center gap-4"><span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-vivo/8 text-vivo"><Droplets className="size-7" strokeWidth={1.6} aria-hidden /></span><div><p className="text-base font-semibold text-vivo">Revisão sistemática</p><h3 className="mt-1 text-2xl font-bold sm:text-3xl">Ácido hialurônico<Citacao fontes={[3]} /></h3></div></div>
          <p className="mt-6 text-lg leading-relaxed text-suave">Presente naturalmente no líquido das articulações, o ácido hialurônico também é estudado por via oral. A revisão reúne pesquisas com doses entre 30 e 300 mg ao dia.</p>
          <div className="mt-6 grow border-t border-prof/15 pt-5"><h4 className="text-lg font-semibold">Na composição do Bem Movere</h4><p className="mt-2 text-base leading-relaxed text-suave sm:text-lg">A porção contém 50 mg. Estar nessa faixa não comprova equivalência entre preparações, nem permite transferir os resultados dos estudos para a fórmula.</p></div>
        </article>
      </div>
      <p className="mx-auto mt-6 max-w-4xl text-center text-base leading-relaxed text-suave sm:text-lg">As pesquisas apresentadas avaliaram ingredientes e preparações específicas. Não são ensaios clínicos do Bem Movere.</p>

      <article className="campo-azul mt-12 rounded-2xl p-6 text-white sm:mt-16 sm:rounded-3xl sm:p-10">
        <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-12">
          <div><p className="text-base font-semibold text-ciano sm:text-lg">Mecanismo proposto · Tolerância oral</p><h3 className="mt-3 max-w-lg text-balance text-3xl font-bold leading-tight tracking-tight sm:text-[2.1rem]">Por que a estrutura do colágeno importa</h3></div>
          <p className="text-lg leading-relaxed text-white/90">Na forma não desnaturada, regiões da proteína chamadas epítopos permanecem preservadas. A literatura descreve uma possível interação com o sistema imune intestinal.<a href="#ref-2" className="ml-2 inline-flex min-h-7 min-w-7 items-center justify-center rounded border border-ciano/50 text-base font-semibold text-ciano hover:bg-white/10" aria-label="Referência 2: Gupta e Maffulli">2</a></p>
        </div>
        <ol className="mt-9 grid gap-7 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-8">
          {[
            ["Estrutura preservada", "Epítopos do colágeno tipo II são mantidos na forma não desnaturada."],
            ["Reconhecimento intestinal", "O antígeno pode ser captado nas placas de Peyer, estruturas de defesa do intestino."],
            ["Células reguladoras", "O processo pode favorecer células T reguladoras específicas para o colágeno tipo II."],
            ["Modulação da resposta", "Essas células participariam da regulação da resposta inflamatória articular."],
          ].map(([t, d], i) => <li key={t} className="border-t border-white/30 pt-5"><span className="text-3xl font-bold tabular-nums text-ciano">0{i + 1}</span><h4 className="mt-4 text-xl font-bold leading-tight lg:min-h-12 xl:min-h-0">{t}</h4><p className="mt-3 text-lg leading-relaxed text-white/90">{d}</p></li>)}
        </ol>
        <p className="mt-8 border-t border-white/25 pt-5 text-base leading-relaxed text-white/85">A descrição de um mecanismo biológico ajuda a compreender o ingrediente, mas não comprova, por si só, benefício clínico da fórmula.</p>
      </article>
    </div>
  </section>;
}

export function Referencias() {
  return <section id="referencias" className="scroll-mt-20 bg-gelo px-5 py-14 sm:px-8 sm:py-20" aria-labelledby="t-referencias">
    <div className="mx-auto max-w-[76rem]">
      <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-12">
        <div><p className="flex items-center gap-2 text-base font-semibold text-vivo sm:text-lg"><BookOpen className="size-5" aria-hidden /> Fontes para consultar</p><h2 id="t-referencias" className="mt-3 text-balance text-3xl font-bold leading-tight tracking-tight sm:text-[2.6rem]">Referências científicas <span className="text-vivo">e regulatórias</span></h2></div>
        <p className="text-lg leading-relaxed text-suave">A mesma numeração do informe técnico, com acesso às fontes originais. Os títulos abaixo descrevem o tema de cada publicação.</p>
      </div>
      {[{ titulo: "Estudos e revisões", inicio: 0, fim: 5 }, { titulo: "Fontes regulatórias", inicio: 5, fim: 8 }].map((grupo) => <div key={grupo.titulo} className="mt-9 sm:mt-12">
        <h3 className="mb-4 text-xl font-bold sm:text-2xl">{grupo.titulo}</h3>
        <ol start={grupo.inicio + 1} className="overflow-hidden rounded-2xl border border-prof/15 bg-white sm:rounded-3xl">
          {REFERENCIAS.slice(grupo.inicio, grupo.fim).map((r) => <li key={r.id} id={`ref-${r.id}`} className="scroll-mt-24 border-t border-prof/15 p-5 first:border-t-0 target:bg-bruma/60 sm:p-7">
            <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 gap-y-4 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-x-6 lg:grid-cols-[3.5rem_minmax(0,1fr)_auto] lg:items-center">
              <span className="grid size-10 place-items-center rounded-xl bg-vivo/8 text-xl font-bold tabular-nums text-vivo sm:size-14 sm:text-2xl" aria-hidden="true">{r.id.toString().padStart(2, "0")}</span>
              <div className="min-w-0"><p className="text-base font-semibold text-vivo">{r.tipo}</p><p className="mt-2 text-lg font-semibold leading-snug sm:text-xl">{r.titulo}</p><p className="mt-2 text-base leading-relaxed text-suave sm:text-lg">{r.autores} · {r.publicacao}</p></div>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="col-start-2 inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-md border border-prof/20 px-4 py-2 text-base font-semibold text-vivo transition-colors hover:border-vivo hover:bg-gelo lg:col-start-3">Consultar fonte <ArrowUpRight className="size-4 shrink-0" aria-hidden /><span className="sr-only"> {r.id}, abre em nova aba</span></a>
            </div>
          </li>)}
        </ol>
      </div>)}
      <p className="mt-7 max-w-4xl text-base leading-relaxed text-suave sm:text-lg">Documentos regulatórios descrevem requisitos e condições de uso; não equivalem a ensaios de eficácia da fórmula final. O estudo de interação da vitamina K2 com anticoagulantes está na referência 5.</p>
    </div>
  </section>;
}
