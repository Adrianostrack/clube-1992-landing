import type { Metadata } from "next";
import Link from "next/link";
import AppClube from "../components/appClube";
import DatasTemporada from "../components/datasTemporada";
import HomeMotion from "../components/motion/homeMotion";
import PlanosGrade from "../components/planosGrade";
import VideoClube from "../components/videoClube";
import WhatsLink from "../components/whatsLink";
import { alojamento, competicao, datasTemporada, formatPreco, planosCompeticao } from "../data/club";

// Só competição: atletas de Carazinho e região e atletas do alojamento. A escolinha tem página própria.
export const metadata: Metadata = {
  title: "Atletas de competição · Clube 1992, Carazinho",
  description:
    "Equipes de competição do Clube 1992 na temporada 2027: atletas de Carazinho e região e atletas do alojamento. Planos, datas e inscrição.",
};

const SECTIONS = [
  { id: "topo", label: "Início" },
  { id: "planos", label: "Planos" },
  { id: "datas", label: "Datas" },
  { id: "alojamento", label: "Alojamento" },
];

export default function CompeticaoPage() {
  return (
    <main>
      {/* 1. QUEM SÃO */}
      <section id="topo" className="bg-ink">
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-12 md:px-8 md:pb-28 md:pt-20">
          <h1 data-split className="max-w-5xl font-display text-6xl font-black uppercase leading-[0.86] md:text-8xl">
            Atletas de competição
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-bone/80">
            Atletas que disputam os campeonatos pelo clube. Quem é de Carazinho
            e região e quem mora no alojamento treinam juntos.
          </p>

          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            <div className="flex flex-col rounded-[1.25rem] bg-gold p-6 text-ink md:p-10">
              <h2 className="font-display text-4xl font-black uppercase leading-none md:text-5xl">
                De Carazinho e região
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink/85">
                O atleta mora em casa, vem treinar no clube e escolhe um dos
                três planos.
              </p>
              <p className="mt-4 text-ink/85">
                A partir de {formatPreco(Math.min(...planosCompeticao.map((p) => p.valor)))} por mês.
              </p>
              <div className="mt-8 lg:mt-auto lg:pt-8">
                <Link
                  href="/inscricao"
                  className="block rounded-full bg-ink px-7 py-4 text-center font-semibold text-bone transition-colors hover:bg-coal sm:inline-block"
                >
                  Fazer inscrição
                </Link>
              </div>
            </div>

            <div className="flex flex-col rounded-[1.25rem] border border-white/15 bg-coal p-6 md:p-10">
              <h2 className="font-display text-4xl font-black uppercase leading-none md:text-5xl">Do alojamento</h2>
              <p className="mt-4 text-lg leading-relaxed text-bone/80">
                Para o atleta que mora longe e vem morar no clube.
              </p>
              <p className="mt-4 text-bone/80">
                {formatPreco(alojamento.mensalidade)} por mês, com alojamento e
                alimentação. Não paga a mensalidade de competição.
              </p>
              <div className="mt-8 lg:mt-auto lg:pt-8">
                <Link
                  href="/alojamento"
                  className="block rounded-full border border-bone/40 px-7 py-4 text-center font-semibold transition-colors hover:border-gold hover:text-gold sm:inline-block"
                >
                  Conhecer o alojamento
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PLANOS */}
      <section id="planos" className="bg-bone text-ink">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <h2 data-split className="font-display text-5xl font-black uppercase leading-[0.9] md:text-7xl">
            Planos de competição
          </h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-ink/80">
            Para quem mora em Carazinho ou na região. Quem está no alojamento
            não paga estes planos.
          </p>
          <PlanosGrade planos={planosCompeticao} />
          <p className="mt-5 max-w-2xl leading-relaxed text-ink/75 sm:border-t sm:border-ink/15 sm:pt-5">
            A mensalidade vence todo dia 10 e é paga por Pix. Os valores de
            inscrição na federação, de torneios e de campeonatos são explicados
            nas reuniões, antes do início da competição.
          </p>
          <Link
            href="/inscricao"
            className="mt-8 block rounded-full bg-ink px-7 py-4 text-center font-semibold text-bone transition-colors hover:bg-coal sm:inline-block"
          >
            Fazer inscrição
          </Link>
        </div>
      </section>

      {/* 3. DATAS */}
      <section id="datas" className="bg-coal">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 data-split className="font-display text-5xl font-black uppercase leading-[0.9] md:text-7xl">
              Temporada {competicao.temporada}
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-bone/75">
              O clube está em processo para conquistar o certificado de clube
              formador.
            </p>
            <AppClube className="mt-12" />
          </div>
          <DatasTemporada datas={datasTemporada} className="lg:col-span-6" />
        </div>
      </section>

      {/* 4. VÍDEO E ALOJAMENTO */}
      <section id="alojamento" className="bg-ink">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <VideoClube />
          </div>
          <div className="lg:col-span-4">
            <h2 data-split className="font-display text-5xl font-black uppercase leading-[0.9] md:text-6xl">
              A vida no alojamento
            </h2>
            <p className="mt-5 leading-relaxed text-bone/80">
              No vídeo, o Adriano mostra o clube, o refeitório e a rotina de quem
              fica no alojamento. São dois alojamentos, com capacidade total para{" "}
              {alojamento.capacidade} atletas.
            </p>
            <WhatsLink
              assunto="COMPETICAO"
              className="mt-8 block rounded-full bg-gold px-7 py-4 text-center font-semibold text-ink transition-colors hover:bg-bone sm:inline-block"
            >
              Falar sobre competição
            </WhatsLink>
            <p className="mt-10 text-sm text-bone/60">Competições citadas no vídeo</p>
            <ul className="mt-3 space-y-1 text-bone/85">
              {competicao.citadasNoVideo.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <HomeMotion sections={SECTIONS} />
    </main>
  );
}
