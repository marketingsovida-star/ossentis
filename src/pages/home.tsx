import { useEffect, useRef, useState } from "react";
import { BookOpen, Download, Eye, FlaskConical, HeartPulse, Headset, Leaf, ShieldCheck, type LucideIcon } from "lucide-react";
import { ProdutoAtivos } from "@/components/ativos";
import { Beneficios } from "@/components/beneficios";
import { Evidencias, Referencias } from "@/components/evidencias";
import { Compra } from "@/components/compra";
import { Faixa, Faq, Footer, Header } from "@/components/ui";
import { asset, INFORME_TECNICO } from "@/data/produtos";
import { useHead } from "@/lib/head";

const DIFERENCIAIS: [LucideIcon, string, string][] = [
  [Eye, "Você sabe o que está escolhendo", "Ativos e quantidades apresentados de forma clara, para uma escolha mais consciente."],
  [HeartPulse, "Tecidos que trabalham juntos", "Uma composição que reúne nutrientes relacionados a ossos, matriz de colágeno e função muscular."],
  [Leaf, "Oito ativos, doses claras", "Colágeno tipo II não desnaturado, ácido hialurônico, curcumina, MSM, magnésio e vitaminas C, D3 e K2."],
  [FlaskConical, "Desenvolvimento técnico", "Uma equipe técnica reúne ingredientes selecionados e referências científicas para orientar o desenvolvimento da fórmula."],
  [ShieldCheck, "Evidências com contexto", "Resultados, doses e limites dos estudos apresentados junto às referências originais."],
  [Headset, "Estamos perto de você", "Atendimento ágil, humano e uma comunicação simples e clara."],
];

function Hero({ refHero }: { refHero: React.RefObject<HTMLElement | null> }) {
  const imagemBanner = asset("/photos/casal-parque-novo-enviado.webp");
  return (
    <section ref={refHero} id="topo" className="relative overflow-hidden lg:min-h-svh">
      <div className="hero-scene">
        <div className="hero-scene-backdrop" aria-hidden="true" style={{ backgroundImage: `url("${imagemBanner}")` }} />
        <img src={imagemBanner} alt="Casal de idosos caminhando em um parque florido sob o céu azul" fetchPriority="high" width={1672} height={941} className="hero-photo" />
      </div>
      <div className="hero-legibility" aria-hidden="true" />
      <Faixa className="py-3 sm:py-4 lg:absolute lg:inset-x-0 lg:bottom-0" />
      <div className="relative mx-auto flex max-w-7xl items-center px-5 py-9 lg:min-h-svh lg:px-8 lg:pb-24">
        <div className="sobe mx-auto w-full max-w-[32rem] text-center lg:mx-0 lg:max-w-[min(32rem,48%)] lg:text-left">
          <img src={asset("/brand/logo-azul-escuro.svg")} alt="Ossentis" className="mx-auto h-12 w-auto lg:mx-0 lg:h-16" />
          <h1 className="mt-5 text-balance text-[2.5rem] font-bold leading-[1.05] tracking-tight text-prof lg:mt-6 lg:text-[3rem] lg:leading-[1.08] xl:text-[3.5rem]"><span className="lg:block">Cuidado articular para</span>{" "}<span className="lg:block">seguir em movimento</span></h1>
          <p className="mt-5 text-balance text-lg leading-relaxed text-prof lg:font-medium xl:text-xl">Oito ativos em uma só fórmula para cuidar de ossos e articulações e viver o que o movimento permite.</p>
          <div className="mt-7 grid gap-2.5 lg:grid-cols-2 lg:gap-3">
            <a href="#produto" className="brilho grid h-14 place-items-center rounded-md bg-vivo text-lg font-semibold text-white lg:border lg:border-prof/20 lg:bg-white lg:text-prof">Conhecer o produto</a>
            <a href="#comprar" className="brilho grid h-14 place-items-center rounded-md bg-prof text-lg font-semibold text-white lg:bg-vivo">Comprar agora</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Diferenciais() {
  return (
    <section id="diferenciais" className="scroll-mt-14 px-5 pb-8 pt-12 text-white sm:px-8 sm:pt-14">
      <div className="mx-auto max-w-[72rem]">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-[2.6rem]">O cuidado que faz a <span className="text-ciano">diferença</span></h2>
        <p className="mt-2 text-center text-white/85">Mais clareza em cada escolha. Mais confiança em cada movimento.</p>
        <ul className="mt-7 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {DIFERENCIAIS.map(([I, t, d]) => (
            <li key={t} className="rounded-2xl bg-gelo p-5 text-prof transition-transform duration-300 lg:hover:-translate-y-1">
              <span className="grid size-10 place-items-center rounded-xl bg-vivo/10 text-vivo"><I className="size-5" strokeWidth={1.6} aria-hidden /></span>
              <h3 className="mt-3 text-xl font-bold leading-snug">{t}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-suave">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Ciencia() {
  return (
    <section id="ciencia" className="scroll-mt-20 px-5 pb-12 pt-4 sm:px-8 sm:pb-14" aria-labelledby="titulo-ciencia">
      <div className="mx-auto grid max-w-[72rem] items-center gap-7 rounded-2xl bg-gelo p-5 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-10 md:p-8">
        <a href={asset(INFORME_TECNICO)} target="_blank" rel="noopener noreferrer" aria-label="Abrir informe técnico da Ossentis em PDF, em nova aba" className="group mx-auto block w-full max-w-64 md:max-w-none">
          <img src={asset("/documents/informe-tecnico-v9-previa.webp")} alt="Informe técnico atualizado: tecidos da articulação, gráfico do estudo clínico e composição do Bem Movere" width={595} height={842} loading="lazy" className="w-full rounded-md border border-prof/15 shadow-lg transition-transform group-hover:-translate-y-1" />
        </a>
        <div>
          <p className="flex items-center gap-2 font-semibold text-vivo"><FlaskConical className="size-5" aria-hidden /> Ciência e transparência</p>
          <h2 id="titulo-ciencia" className="mt-3 text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl">A composição explicada, com as fontes à mão.</h2>
          <p className="mt-4 text-lg leading-relaxed">O Bem Movere foi desenvolvido por uma equipe técnica, com seleção criteriosa de ativos e respaldo na literatura científica sobre seus ingredientes.</p>
          <p className="mt-3 leading-relaxed text-suave">O informe atualizado organiza os fundamentos por tecido da articulação, apresenta o mecanismo proposto de tolerância oral e reúne dados de pesquisas sobre os ingredientes. Consulte a composição por porção e a bibliografia em um só documento.</p>
          <div className="mt-6 border-t border-prof/15 pt-5">
            <h3 className="text-xl font-bold">Conheça o informe técnico</h3>
            <p className="mt-2 leading-relaxed text-suave">Abra a versão atualizada para consultar os detalhes técnicos e as oito referências científicas e regulatórias reunidas pela marca.</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <a href={asset(INFORME_TECNICO)} target="_blank" rel="noopener noreferrer" className="brilho flex min-h-12 items-center justify-center gap-2 rounded-md bg-vivo px-5 py-3 font-semibold text-white"><BookOpen className="size-5 shrink-0" aria-hidden /> Ler informe técnico <span className="text-sm font-normal">(PDF)</span><span className="sr-only">, abre em nova aba</span></a>
              <a href={asset(INFORME_TECNICO)} download className="flex min-h-12 items-center justify-center gap-2 rounded-md border border-prof/25 px-5 py-3 font-semibold hover:border-vivo hover:text-vivo"><Download className="size-5 shrink-0" aria-hidden /> Baixar PDF</a>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-suave">As evidências citadas se referem a ingredientes estudados isoladamente e não representam um estudo clínico da fórmula final. Este produto não é um medicamento.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  useHead({
    title: "Ossentis | Cuidado articular para seguir em movimento",
    description: "Conheça o Bem Movere: oito ativos, composição por porção, fundamentos sobre ossos e articulações e referências científicas dos ingredientes.",
    path: "/",
  });
  const refHero = useRef<HTMLElement>(null);
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisivel(!e.isIntersecting), { rootMargin: "-80px 0px 0px" });
    if (refHero.current) io.observe(refHero.current);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Header home visivel={visivel} />
      <main>
        <Hero refHero={refHero} />
        <ProdutoAtivos
          rotulo="Saúde óssea e articular · 60 cápsulas"
          titulo={<>Ossos e articulações <span className="text-vivo">cuidados em uma só fórmula</span></>}
          descricao="Colágeno tipo II não desnaturado e mais sete ativos: ácido hialurônico, curcumina, MSM, magnésio e vitaminas C, D3 e K2. Uma composição com quantidades declaradas e fundamentos científicos para conhecer o papel de cada ingrediente. Duas cápsulas ao dia."
        />
        <div className="produto-divisor" aria-hidden="true" />
        <div className="campo-claro">
        <Beneficios />
        <Evidencias />
        <Compra />
        </div>
        <div className="campo-azul">
          <Diferenciais />
          <Ciencia />
        </div>
        <Referencias />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
