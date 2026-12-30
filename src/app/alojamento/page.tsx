import type { Metadata } from "next";
import Link from "next/link";
import AppClube from "../components/appClube";
import DatasTemporada from "../components/datasTemporada";
import HomeMotion from "../components/motion/homeMotion";
import Photo from "../components/photo";
import VideoClube from "../components/videoClube";
import WhatsLink from "../components/whatsLink";
import { WHATSAPP_ESPORTES_DISPLAY, alojamento, alojamentoItens, alojamentos, datasTemporada, formatPreco } from "../data/club";

// Link separado para mandar a quem quer saber do alojamento. O vídeo é o mesmo da página Atletas.
export const metadata: Metadata = {
  title: "Alojamento para atletas · Clube 1992, Carazinho",
  description:
    "Vídeo, fotos, valor e rotina do alojamento do Clube 1992 em Carazinho. Dois alojamentos, com quartos para 4 e para 6 atletas e capacidade total para 50.",
};

const SECTIONS = [
  { id: "topo", label: "Vídeo" },
  { id: "quartos", label: "Quartos" },
  { id: "valor", label: "Valor" },
  { id: "rotina", label: "Rotina" },
];

const dia = [
  { titulo: "Manhã", texto: "Acorda às 6h, faz academia com profissional e vai para a escola." },
  { titulo: "Tarde", texto: "Almoço de segunda a sábado, descanso e treino." },
  { titulo: "Aulas", texto: "Oratória na segunda-feira, às 19h. Inglês na terça e na quinta. Também tem aula de tática de campo." },
  { titulo: "Domingo", texto: "É a folga da cozinheira, então o clube não serve refeição." },
];

const apoio = [
  {
    titulo: "Estudo",
    texto:
      "Quatro escolas parceiras ficam perto do clube. O clube acompanha as notas e dá reforço. Quem repete de ano ou abandona a escola sai do clube e não volta.",
  },
  {
    titulo: "Transferência escolar",
    texto: "O clube cuida de toda a transferência do atleta para a escola daqui.",
  },
  {
    titulo: "Refeitório",
    texto:
      "Liberado pela vigilância sanitária e pelas federações. No prato, arroz, feijão, carne e massa. No domingo não tem refeição.",
  },
  {
    titulo: "Saúde",
    texto:
      "Centro médico com fisioterapeuta no clube. Se o atleta passar mal, o clube se responsabiliza e leva para a UPA ou para o hospital.",
  },
  {
    titulo: "Estrutura",
    texto: "Academia, sauna, piscina, três campos de society, três quadras de areia e sala de aula.",
  },
  {
    titulo: "Regras",
    texto: "Higiene do alojamento, comportamento e rendimento na escola são cobrados de todos.",
  },
];

export default function AlojamentoPage() {
  return (
    <main>
      {/* 1. VÍDEO */}
      <section id="topo" className="bg-ink">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-10 md:px-8 md:pt-16">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h1 data-split className="font-display text-6xl font-black uppercase leading-[0.86] md:text-8xl lg:col-span-8">
              Alojamento para atletas
            </h1>
            <p className="text-lg leading-relaxed text-bone/80 lg:col-span-4">
              São dois alojamentos dentro do Clube 1992, em Carazinho, com
              capacidade total para {alojamento.capacidade} atletas.
            </p>
          </div>
          <div className="mt-10">
            <VideoClube />
          </div>
        </div>

        {/* Fotos da estrutura (lista em data/club.ts) */}
        <div
          className="snap-gallery flex gap-3 overflow-x-auto scroll-px-5 px-5 pb-20 md:scroll-px-8 md:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
          aria-label="Fotos do alojamento"
          role="region"
          tabIndex={0}
        >
          {alojamentos.map((a) => (
            <Photo
              key={a.src}
              src={a.src}
              alt={a.alt}
              className="aspect-[16/9] w-[78vw] shrink-0 rounded-[1rem] sm:w-[24rem]"
              sizes="(min-width: 640px) 384px, 78vw"
            />
          ))}
        </div>
      </section>

      {/* 2. QUARTOS E VALOR */}
      <section id="quartos" className="bg-bone text-ink">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 data-split className="font-display text-5xl font-black uppercase leading-[0.9] md:text-7xl">
              Os quartos
            </h2>
            <ul className="mt-8 border-t border-ink/15">
              {alojamentoItens.map((item) => (
                <li key={item} className="border-b border-ink/15 py-3 text-lg">
                  {item}
                </li>
              ))}
              <li className="border-b border-ink/15 py-3 text-lg">Câmeras nos quartos, e os pais podem acompanhar</li>
            </ul>
          </div>

          <div id="valor" className="scroll-mt-24 self-start rounded-[1.25rem] bg-gold p-6 md:p-10 lg:col-span-5 lg:col-start-8">
            <h2 className="font-semibold">Temporada {alojamento.temporada}</h2>
            <p className="mt-3">
              <span className="font-display text-7xl font-black leading-none md:text-8xl">
                {formatPreco(alojamento.mensalidade)}
              </span>
              <span className="whitespace-nowrap"> por mês</span>
            </p>
            <p className="mt-5 leading-relaxed text-ink/85">
              Inclui alojamento e alimentação, menos no domingo. Quem fica no alojamento não paga
              a mensalidade de competição.
            </p>
            <ul className="mt-5 space-y-3 border-t border-ink/25 pt-5 leading-relaxed text-ink/85">
              <li>
                O café da manhã, todos os dias, e as refeições de domingo são por
                conta do atleta. Os alojamentos têm cozinha para preparar.
              </li>
              <li>
                Viagens e inscrições de campeonato são à parte. O clube faz
                rifas e ações para ajudar a arrecadar.
              </li>
              <li>
                O desconto é por mérito, para quem se dedica nos treinos, na
                escola e no alojamento.
              </li>
            </ul>
            <WhatsLink
              assunto="ALOJAMENTO"
              className="mt-8 block rounded-full bg-ink px-7 py-4 text-center font-semibold text-bone transition-colors hover:bg-coal"
            >
              Falar sobre o alojamento
            </WhatsLink>
            <p className="mt-4 text-center text-sm text-ink/75">
              Departamento de Esportes: {WHATSAPP_ESPORTES_DISPLAY}
            </p>
          </div>
        </div>
      </section>

      {/* 3. ROTINA */}
      <section id="rotina" className="bg-coal">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 data-split className="font-display text-5xl font-black uppercase leading-[0.9] md:text-7xl">
              A rotina
            </h2>
            <dl className="mt-8 border-t border-white/15">
              {dia.map((d) => (
                <div key={d.titulo} className="border-b border-white/15 py-5">
                  <dt className="font-display text-2xl font-extrabold uppercase leading-none">{d.titulo}</dt>
                  <dd className="mt-2 leading-relaxed text-bone/75">{d.texto}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-14 font-display text-4xl font-black uppercase leading-none">
              Chegada em {alojamento.temporada}
            </h3>
            <DatasTemporada datas={datasTemporada} className="mt-6" />
            <AppClube className="mt-14" />
          </div>
          <dl className="space-y-10 lg:col-span-5 lg:col-start-8 lg:pt-4">
            {apoio.map((a) => (
              <div key={a.titulo}>
                <dt className="font-display text-3xl font-extrabold uppercase leading-none text-gold">{a.titulo}</dt>
                <dd className="mt-3 leading-relaxed text-bone/80">{a.texto}</dd>
              </div>
            ))}
            <div>
              <dt className="sr-only">Mais sobre o futebol</dt>
              <dd>
                <Link
                  href="/competicao"
                  className="font-semibold underline decoration-gold decoration-2 underline-offset-8 hover:text-gold"
                >
                  Atletas de competição do 1992
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <HomeMotion sections={SECTIONS} />
    </main>
  );
}
