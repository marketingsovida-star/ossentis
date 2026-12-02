import { useEffect, useRef, useState } from "react";
import { BookOpen, Download, Eye, FlaskConical, HeartPulse, Headset, Leaf, ShieldCheck, type LucideIcon } from "lucide-react";
import { ProdutoAtivos } from "@/components/ativos";
import { Beneficios } from "@/components/beneficios";
import { Compra } from "@/components/compra";
import { Faixa, Faq, Footer, Header } from "@/components/ui";
import { asset, INFORME_TECNICO } from "@/data/produtos";
import { useHead } from "@/lib/head";

const DIFERENCIAIS: [LucideIcon, string, string][] = [
  [Eye, "Você sabe o que está escolhendo", "Ativos e quantidades apresentados de forma clara, para uma escolha mais consciente."],
  [HeartPulse, "Cuidado completo", "Ossos, cartilagens, articulações e músculos reunidos em uma só fórmula."],
  [Leaf, "Ingredientes selecionados", "Cada fórmula nasce de uma escolha criteriosa de ativos e combinações."],
  [FlaskConical, "Desenvolvimento técnico", "Uma equipe técnica reúne ingredientes selecionados e referências científicas para orientar o desenvolvimento da fórmula."],
  [ShieldCheck, "Transparência de verdade", "Informações completas e acessíveis para você entender melhor o que está consumindo."],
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
      <Faixa className="py-3 sm:py-4 lg:absolute lg:inset-x-0 lg:bottom-0" />
      <div className="relative mx-auto flex max-w-7xl items-center px-5 py-9 lg:min-h-svh lg:px-8 lg:pb-24">
        <div className="sobe mx-auto w-full max-w-[32rem] text-center lg:mx-0 lg:max-w-[min(32rem,48%)] lg:text-left">
          <picture>
            <source media="(min-width: 1024px)" srcSet={asset("/brand/logo-branco.svg")} />
            <img src={asset("/brand/logo-azul.svg")} alt="Ossentis" className="mx-auto h-12 w-auto lg:mx-0 lg:h-16 lg:drop-shadow-[0_1px_3px_#0006]" />
          </picture>
          <h1 className="mt-5 text-balance text-[2.5rem] font-bold leading-[1.05] tracking-tight lg:mt-6 lg:text-[3rem] lg:leading-[1.08] lg:text-white lg:[text-shadow:0_1px_3px_#0009] xl:text-[3.5rem]"><span className="lg:block">Cuidado articular para</span>{" "}<span className="text-vivo lg:block lg:text-white">seguir em movimento</span></h1>
          <p className="mt-5 text-balance text-lg leading-relaxed lg:text-white lg:[text-shadow:0_1px_3px_#000c] xl:text-xl">Oito ativos em uma só fórmula para cuidar de ossos e articulações e viver o que o movimento permite.</p>
          <div className="mt-7 grid gap-2.5 lg:grid-cols-2 lg:gap-3">
            <a href="#produto" className="brilho grid h-14 place-items-center rounded-md bg-vivo text-lg font-semibold text-white lg:bg-white lg:text-prof">Conhecer o produto</a>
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
          <img src={asset("/documents/informe-tecnico-previa.webp")} alt="Prévia do informe técnico Ossentis: composição, articulação do joelho e referências científicas" width={595} height={842} loading="lazy" className="w-full rounded-md border border-prof/15 shadow-lg transition-transform group-hover:-translate-y-1" />
        </a>
        <div>
          <p className="flex items-center gap-2 font-semibold text-vivo"><FlaskConical className="size-5" aria-hidden /> Ciência e transparência</p>
          <h2 id="titulo-ciencia" className="mt-3 text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Conhecimento técnico em cada escolha.</h2>
          <p className="mt-4 text-lg leading-relaxed">O Bem Movere foi desenvolvido por uma equipe técnica, com seleção criteriosa de ativos e respaldo na literatura científica sobre seus ingredientes.</p>
          <p className="mt-3 leading-relaxed text-suave">Colágeno tipo II não desnaturado e mais sete ativos em uma fórmula voltada ao cuidado com ossos, cartilagens, articulações e músculos. Composição clara e referências disponíveis para uma escolha informada.</p>
          <div className="mt-6 border-t border-prof/15 pt-5">
            <h3 className="text-xl font-bold">Conheça o informe técnico</h3>
            <p className="mt-2 leading-relaxed text-suave">Consulte a composição, os fundamentos dos ingredientes e as referências científicas reunidas no material da marca, destinado a profissionais de saúde.</p>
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
    description: "Cápsulas com oito ativos para o cuidado com ossos, cartilagens e articulações.",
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
          descricao="Colágeno tipo II, ácido hialurônico, MSM e cúrcuma para as articulações. Magnésio e vitaminas C, D e K2 para os ossos. Oito ativos em duas cápsulas ao dia, para quem quer continuar se movendo com liberdade."
        />
        <div className="produto-divisor" aria-hidden="true" />
        <div className="campo-claro">
        <Beneficios />
        <Compra />
        </div>
        <div className="campo-azul">
          <Diferenciais />
          <Ciencia />
        </div>
        <Faq />
      </main>
      <Footer />
    </>
  );
}
