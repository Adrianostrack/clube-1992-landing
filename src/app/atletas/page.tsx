import type { Metadata } from "next";
import Link from "next/link";
import HomeMotion from "../components/motion/homeMotion";
import Photo from "../components/photo";
import VideoClube from "../components/videoClube";
import WhatsLink from "../components/whatsLink";
import { alojamento, camisaTreino, competicao, formatPreco, horariosEscolinha, planosEscolinha } from "../data/club";

export const metadata: Metadata = {
  title: "Atletas · Escolinha e competição no Clube 1992, Carazinho",
  description:
    "Escolinha de futebol dos 3 aos 15 anos, sem taxa de inscrição, e equipes de competição do Clube 1992. Turmas, horários e uniforme.",
};

const SECTIONS = [
  { id: "topo", label: "Início" },
  { id: "horarios", label: "Horários" },
  { id: "video", label: "Alojamento" },
];

export default function AtletasPage() {
  return (
    <main>
      {/* 1. AS DUAS FORMAS */}
      <section id="topo" className="bg-ink">
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-12 md:px-8 md:pb-28 md:pt-20">
          <h1 data-split className="max-w-5xl font-display text-6xl font-black uppercase leading-[0.86] md:text-8xl">
            Dois jeitos de jogar no 1992
          </h1>

          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            <div className="flex flex-col rounded-[1.25rem] bg-gold p-6 text-ink md:p-10">
              <h2 className="font-display text-5xl font-black uppercase leading-none md:text-6xl">Escolinha</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink/85">
                Treinos toda semana para crianças e adolescentes, nas quadras de
                society do clube. Não cobramos taxa de inscrição e você tem
                direito a uma aula gratuita.
              </p>
              <p className="mt-4 text-ink/85">
                A partir de {formatPreco(Math.min(...planosEscolinha.map((p) => p.valor)))} por mês.{" "}
                <Link href="/planos" className="font-semibold underline underline-offset-4 hover:no-underline">
                  Ver planos
                </Link>
              </p>
              <div className="mt-8 lg:mt-auto lg:pt-8">
                <WhatsLink
                  assunto="ESCOLINHA"
                  className="block rounded-full bg-ink px-7 py-4 text-center font-semibold text-bone transition-colors hover:bg-coal sm:inline-block"
                >
                  Agendar aula gratuita
                </WhatsLink>
              </div>
            </div>

            <div className="flex flex-col rounded-[1.25rem] border border-white/15 bg-coal p-6 md:p-10">
              <h2 className="font-display text-5xl font-black uppercase leading-none md:text-6xl">Competição</h2>
              <p className="mt-4 text-lg leading-relaxed text-bone/80">
                Atletas que disputam campeonatos pelo clube.
              </p>
              <p className="mt-4 text-bone/80">
                A temporada de {competicao.temporada} ainda não está definida. A
                apresentação será {competicao.apresentacao}.
              </p>
              <p className="mt-4 text-bone/80">
                O clube está em processo para conquistar o certificado de clube
                formador.
              </p>
              <div className="mt-8 lg:mt-auto lg:pt-8">
                <WhatsLink
                  assunto="COMPETICAO"
                  className="block rounded-full border border-bone/40 px-7 py-4 text-center font-semibold transition-colors hover:border-gold hover:text-gold sm:inline-block"
                >
                  Falar sobre competição
                </WhatsLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HORÁRIOS E UNIFORME */}
      <section id="horarios" className="bg-bone text-ink">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 data-split className="font-display text-5xl font-black uppercase leading-[0.9] md:text-7xl">
              Horários da escolinha
            </h2>
            <table className="mt-10 w-full border-t border-ink/20 text-left">
              <caption className="sr-only">Turmas, dias, horários e quadras da escolinha</caption>
              <thead className="hidden text-sm text-ink/60 sm:table-header-group">
                <tr>
                  <th scope="col" className="py-3 pr-4 font-semibold">Turma</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Dias</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Horário</th>
                  <th scope="col" className="py-3 font-semibold">Quadra</th>
                </tr>
              </thead>
              <tbody>
                {horariosEscolinha.map((h) => (
                  <tr key={h.turma} className="block border-t border-ink/15 py-5 first:border-t-0 sm:table-row sm:py-0 sm:first:border-t">
                    <th scope="row" className="block font-display text-3xl font-extrabold uppercase leading-none sm:table-cell sm:py-5 sm:pr-4 sm:text-2xl">
                      {h.turma}
                    </th>
                    <td className="mt-2 block sm:mt-0 sm:table-cell sm:py-5 sm:pr-4">{h.dias}</td>
                    <td className="block sm:table-cell sm:whitespace-nowrap sm:py-5 sm:pr-4">{h.horario}</td>
                    <td className="block text-ink/70 sm:table-cell sm:py-5">{h.quadra}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="lg:col-span-4 lg:pt-3">
            <h3 className="font-display text-4xl font-black uppercase leading-none">Uniforme</h3>
            <ul className="mt-5 space-y-4 leading-relaxed text-ink/80">
              <li>Meia branca e calção preto.</li>
              <li>
                A camisa do clube é obrigatória para treinar. Você compra no
                próprio clube, por {formatPreco(camisaTreino)} cada.
              </li>
            </ul>
            <Photo
              src="/img/site/football-field.webp"
              alt="Quadra de society do clube iluminada no fim da tarde"
              className="mt-8 aspect-[4/3] rounded-[1rem]"
              sizes="(min-width: 1024px) 30vw, 100vw"
            />
          </div>
        </div>
      </section>

      {/* 3. VÍDEO E ALOJAMENTO */}
      <section id="video" className="bg-ink">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <VideoClube />
          </div>
          <div className="lg:col-span-4">
            <h2 data-split className="font-display text-5xl font-black uppercase leading-[0.9] md:text-6xl">
              Alojamento para atletas
            </h2>
            <p className="mt-5 leading-relaxed text-bone/80">
              No vídeo, o Adriano mostra o clube, o refeitório e a rotina de quem
              fica no alojamento. São dois alojamentos, com capacidade total para{" "}
              {alojamento.capacidade} atletas.
            </p>
            <Link
              href="/alojamento"
              className="mt-8 block rounded-full bg-gold px-7 py-4 text-center font-semibold text-ink transition-colors hover:bg-bone sm:inline-block"
            >
              Conhecer o alojamento
            </Link>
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
