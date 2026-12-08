import { ArrowUpRight, BookOpen } from "lucide-react";
import { Citacao } from "@/components/citacao";
import { REFERENCIAS, WOMAC } from "@/data/ciencia";

export function Evidencias() {
  return <section id="evidencias" className="scroll-mt-20 border-t border-prof/10 px-5 py-12 sm:px-8 sm:py-16" aria-labelledby="t-evidencias">
    <div className="mx-auto max-w-[76rem]">
      <p className="text-center font-semibold text-vivo">Da composição à literatura científica</p>
      <h2 id="t-evidencias" className="mx-auto mt-2 max-w-3xl text-balance text-center text-3xl font-bold leading-tight tracking-tight sm:text-[2.6rem]">O que os estudos mostram <span className="text-vivo">sobre os ingredientes</span></h2>
      <p className="mx-auto mt-4 max-w-[47rem] text-center text-lg leading-relaxed text-suave">Entenda os resultados, as condições de pesquisa e o papel de cada ativo. As pesquisas abaixo avaliaram ingredientes e preparações específicas; não são ensaios clínicos do Bem Movere.</p>

      <div className="mt-8 grid items-start gap-5 lg:grid-cols-[1.35fr_1fr]">
        <article className="rounded-2xl border border-prof/15 bg-white p-5 sm:p-8">
          <p className="text-sm font-semibold text-vivo">Colágeno tipo II não desnaturado · Ensaio clínico</p>
          <h3 className="mt-2 text-2xl font-bold leading-tight">Função articular acompanhada por 180 dias<Citacao fontes={[1]} /></h3>
          <p className="mt-3 leading-relaxed text-suave">Estudo multicêntrico, randomizado e duplo-cego com 191 participantes com osteoartrite de joelho, graus 2 ou 3 de Kellgren–Lawrence.</p>
          <figure className="mt-6" aria-labelledby="womac-titulo">
            <figcaption id="womac-titulo" className="font-bold">Variação média do WOMAC total aos 180 dias</figcaption>
            <p className="mt-1 text-sm leading-relaxed text-suave">O índice avalia dor, rigidez e função física. Valores mais negativos representam maior redução do escore.</p>
            <ul className="mt-5 space-y-4" aria-label="Resultados em pontos do WOMAC">
              {WOMAC.map(({ grupo, valor, destaque }) => <li key={grupo}>
                <div className="mb-1.5 flex items-end justify-between gap-3 text-sm"><span className={destaque ? "font-semibold" : "text-suave"}>{grupo}</span><span className="text-lg font-bold tabular-nums">−{Math.abs(valor)}</span></div>
                <div className="h-3 rounded-full bg-prof/5" aria-hidden="true"><div className={`h-full rounded-full ${destaque ? "bg-vivo" : "bg-prof/35"}`} style={{ width: `${Math.abs(valor) / 600 * 100}%` }} /></div>
              </li>)}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-suave">Escala das barras: 0 a 600 pontos de redução. Fonte: Lugo et al., tabela 4, análise ANCOVA; dados no dia 180 de 164 participantes.</p>
          </figure>
          <div className="mt-5 grid grid-cols-2 gap-4 border-y border-prof/15 py-4">
            <p><strong className="block text-xl text-vivo">p = 0,002</strong><span className="text-sm text-suave">UC-II vs. placebo</span></p>
            <p><strong className="block text-xl text-vivo">p = 0,04</strong><span className="text-sm text-suave">UC-II vs. glucosamina + condroitina</span></p>
          </div>
          <details className="mt-4 text-sm leading-relaxed">
            <summary className="cursor-pointer py-2 font-semibold text-vivo">Doses e limites de interpretação</summary>
            <p className="mt-2 text-suave">O estudo utilizou 40 mg/dia do ingrediente UC-II, fornecendo 1,2 mg de colágeno tipo II não desnaturado. O comparador recebeu 1.500 mg de glucosamina e 1.200 mg de condroitina por dia. O Bem Movere declara 1,6 mg de colágeno tipo II não desnaturado por porção; isso não estabelece equivalência com a preparação estudada.</p>
            <p className="mt-2 text-suave">Os valores apresentados são da análise ANCOVA. A diferença em relação à glucosamina + condroitina não foi significativa em outra análise do artigo, o modelo de medidas repetidas (p = 0,25). Os resultados não demonstram regeneração de cartilagem nem eficácia clínica da fórmula final.</p>
            <p className="mt-2 text-suave">Financiamento declarado: InterHealth Nutraceuticals, com vínculos dos autores com a empresa informados no artigo.</p>
          </details>
        </article>

        <div className="grid gap-5">
          <article className="rounded-2xl border border-prof/15 bg-white p-5 sm:p-7">
            <p className="text-sm font-semibold text-vivo">Curcumina · Meta-análise</p>
            <h3 className="mt-2 text-2xl font-bold">Dor e função em 12 estudos<Citacao fontes={[4]} /></h3>
            <p className="mt-3 leading-relaxed text-suave">A análise encontrou melhora de dor e função em relação ao placebo em pessoas com osteoartrite. Não mostrou superioridade em relação aos tratamentos ativos comparados.</p>
            <p className="mt-4 border-t border-prof/10 pt-4 text-sm leading-relaxed text-suave">As doses, formulações e resultados variaram entre os estudos. Não é possível atribuir o mesmo efeito aos 130 mg de curcumina do Bem Movere apenas pela presença do ingrediente.</p>
          </article>
          <article className="rounded-2xl border border-prof/15 bg-white p-5 sm:p-7">
            <p className="text-sm font-semibold text-vivo">Ácido hialurônico · Revisão sistemática</p>
            <h3 className="mt-2 text-2xl font-bold">Um componente do líquido sinovial<Citacao fontes={[3]} /></h3>
            <p className="mt-3 leading-relaxed text-suave">Presente naturalmente no líquido das articulações, o ácido hialurônico também é estudado por via oral. A revisão reúne pesquisas com doses entre 30 e 300 mg ao dia.</p>
            <p className="mt-4 border-t border-prof/10 pt-4 text-sm leading-relaxed text-suave">A porção do Bem Movere contém 50 mg. Estar nessa faixa não comprova equivalência entre preparações, nem permite transferir os resultados dos estudos para a fórmula.</p>
          </article>
        </div>
      </div>

      <article className="mt-6 rounded-2xl bg-prof p-5 text-white sm:p-8">
        <div className="grid gap-5 lg:grid-cols-[1fr_1.6fr] lg:gap-10">
          <div><p className="text-sm font-semibold text-ciano">Mecanismo proposto · Tolerância oral</p><h3 className="mt-2 text-2xl font-bold">Por que a estrutura do colágeno importa</h3><p className="mt-3 leading-relaxed text-white/85">Na forma não desnaturada, regiões da proteína chamadas epítopos permanecem preservadas. A literatura descreve uma possível interação com o sistema imune intestinal.<a href="#ref-2" className="ml-1 align-super text-xs font-semibold text-ciano underline" aria-label="Referência 2: Gupta e Maffulli">2</a></p></div>
          <ol className="grid gap-5 sm:grid-cols-2">
            {[
              ["Estrutura preservada", "Epítopos do colágeno tipo II são mantidos na forma não desnaturada."],
              ["Reconhecimento intestinal", "O antígeno pode ser captado nas placas de Peyer, estruturas de defesa do intestino."],
              ["Células reguladoras", "O processo pode favorecer células T reguladoras específicas para o colágeno tipo II."],
              ["Modulação da resposta", "Essas células participariam da regulação da resposta inflamatória articular."],
            ].map(([t, d], i) => <li key={t} className="border-t border-white/25 pt-3"><span className="text-sm font-semibold text-ciano">0{i + 1}</span><h4 className="mt-1 font-bold">{t}</h4><p className="mt-1 text-sm leading-relaxed text-white/85">{d}</p></li>)}
          </ol>
        </div>
        <p className="mt-6 border-t border-white/20 pt-4 text-sm leading-relaxed text-white/80">A descrição de um mecanismo biológico ajuda a compreender o ingrediente, mas não comprova, por si só, benefício clínico da fórmula.</p>
      </article>
    </div>
  </section>;
}

export function Referencias() {
  return <section id="referencias" className="scroll-mt-20 bg-white px-5 py-12 sm:px-8 sm:py-14" aria-labelledby="t-referencias">
    <div className="mx-auto max-w-[72rem]">
      <p className="flex items-center gap-2 font-semibold text-vivo"><BookOpen className="size-5" aria-hidden /> Fontes para consultar</p>
      <h2 id="t-referencias" className="mt-2 text-3xl font-bold tracking-tight">Referências científicas e regulatórias</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-suave">Numeração correspondente ao informe técnico atualizado. Os títulos abaixo descrevem o tema de cada publicação; os links levam aos artigos e documentos originais.</p>
      <ol className="mt-6 grid gap-x-8 md:grid-cols-2">
        {REFERENCIAS.map((r) => <li key={r.id} id={`ref-${r.id}`} className="scroll-mt-24 border-t border-prof/15 py-5 target:bg-gelo">
          <div className="flex gap-3"><span className="pt-0.5 text-sm font-bold text-vivo" aria-hidden="true">{r.id.toString().padStart(2, "0")}</span><div className="min-w-0"><p className="text-xs font-semibold uppercase tracking-wide text-suave">{r.tipo}</p><p className="mt-1 text-sm font-semibold">{r.autores}</p><p className="mt-1 leading-snug">{r.titulo}</p><p className="mt-1 text-sm text-suave">{r.publicacao}</p><a href={r.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-vivo underline underline-offset-4">Consultar fonte <ArrowUpRight className="size-4" aria-hidden /><span className="sr-only"> {r.id}, abre em nova aba</span></a></div></div>
        </li>)}
      </ol>
      <p className="mt-3 border-t border-prof/15 pt-4 text-sm leading-relaxed text-suave">Documentos regulatórios descrevem requisitos e condições de uso; não equivalem a ensaios de eficácia da fórmula final. O informe também cita o estudo de interação da vitamina K2 com anticoagulantes (referência 5).</p>
    </div>
  </section>;
}
