import type { Metadata } from "next";
import Link from "next/link";
import HomeMotion from "../components/motion/homeMotion";
import Photo from "../components/photo";
import PlanosGrade from "../components/planosGrade";
import WhatsLink from "../components/whatsLink";
import { camisaTreino, formatPreco, horariosEscolinha, multaEscolinha, planosEscolinha } from "../data/club";

// Só escolinha. Competição e alojamento têm página própria.
export const metadata: Metadata = {
  title: "Escolinha de futebol · Clube 1992, Carazinho",
  description:
    "Escolinha de futebol do Clube 1992, dos 3 aos 15 anos, sem taxa de inscrição e com uma aula gratuita. Turmas, horários, planos e uniforme.",
};

const SECTIONS = [
  { id: "topo", label: "Início" },
  { id: "horarios", label: "Horários" },
  { id: "planos", label: "Planos" },
];

export default function EscolinhaPage() {
  return (
    <main>
      {/* 1. APRESENTAÇÃO */}
      <section id="topo" className="bg-gold text-ink">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 data-split className="font-display text-6xl font-black uppercase leading-[0.86] md:text-8xl">
              Escolinha de futebol
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/85">
              Para crianças e adolescentes dos 3 aos 15 anos que querem
              aprender, treinar e se divertir. Os treinos são nas quadras de
              society do clube, duas vezes por semana.
            </p>
            <p className="mt-4 max-w-xl font-semibold">
              Sem taxa de inscrição, e a primeira aula é gratuita.
            </p>
            <WhatsLink
              assunto="ESCOLINHA"
              className="mt-8 block rounded-full bg-ink px-7 py-4 text-center font-semibold text-bone transition-colors hover:bg-coal sm:inline-block"
            >
              Agendar aula gratuita
            </WhatsLink>
          </div>
          <Photo
            src="/img/site/football-field.webp"
            alt="Quadra de society do clube iluminada no fim da tarde"
            className="aspect-[4/3] rounded-[1.25rem] lg:col-span-5"
            sizes="(min-width: 1024px) 40vw, 100vw"
            priority
          />
        </div>
      </section>

      {/* 2. HORÁRIOS E UNIFORME */}
      <section id="horarios" className="bg-bone text-ink">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 data-split className="font-display text-5xl font-black uppercase leading-[0.9] md:text-7xl">
              Turmas e horários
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
          </div>
        </div>
      </section>

      {/* 3. PLANOS */}
      <section id="planos" className="bg-ink">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <div className="rounded-[1.25rem] bg-bone p-6 text-ink md:p-10">
            <h2 className="font-display text-5xl font-black uppercase leading-none md:text-6xl">Planos da escolinha</h2>
            <PlanosGrade planos={planosEscolinha} />
            <p className="mt-5 text-sm leading-relaxed text-ink/70 sm:border-t sm:border-ink/15 sm:pt-5">
              Nos planos com contrato, a multa para cancelar é de {formatPreco(multaEscolinha)}.
            </p>
            <WhatsLink
              assunto="ESCOLINHA"
              className="mt-6 block rounded-full bg-ink px-7 py-4 text-center font-semibold text-bone transition-colors hover:bg-coal sm:inline-block"
            >
              Agendar aula gratuita
            </WhatsLink>
          </div>
          <p className="mt-10 text-bone/80">
            Quer disputar campeonatos pelo clube?{" "}
            <Link
              href="/competicao"
              className="font-semibold text-bone underline decoration-gold decoration-2 underline-offset-8 hover:text-gold"
            >
              Conheça a competição
            </Link>
          </p>
        </div>
      </section>

      <HomeMotion sections={SECTIONS} />
    </main>
  );
}
