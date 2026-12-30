import type { Metadata } from "next";
import Link from "next/link";
import HomeMotion from "../components/motion/homeMotion";
import { formatPreco, planosEscolinha } from "../data/club";

// Porta de entrada do futebol: só separa escolinha de competição. O conteúdo fica em cada página.
export const metadata: Metadata = {
  title: "Futebol · Escolinha e competição no Clube 1992, Carazinho",
  description:
    "Escolinha de futebol dos 3 aos 15 anos e equipes de competição do Clube 1992, em Carazinho. Veja qual é a do seu atleta.",
};

export default function AtletasPage() {
  return (
    <main>
      <section id="topo" className="bg-ink">
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-12 md:px-8 md:pb-28 md:pt-20">
          <h1 data-split className="max-w-5xl font-display text-6xl font-black uppercase leading-[0.86] md:text-8xl">
            Dois jeitos de jogar no 1992
          </h1>

          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            <div className="flex flex-col rounded-[1.25rem] bg-gold p-6 text-ink md:p-10">
              <h2 className="font-display text-5xl font-black uppercase leading-none md:text-6xl">Escolinha</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink/85">
                Para aprender, treinar e se divertir, dos 3 aos 15 anos. Não
                cobramos taxa de inscrição e a primeira aula é gratuita.
              </p>
              <p className="mt-4 text-ink/85">
                A partir de {formatPreco(Math.min(...planosEscolinha.map((p) => p.valor)))} por mês.
              </p>
              <div className="mt-8 lg:mt-auto lg:pt-8">
                <Link
                  href="/escolinha"
                  className="block rounded-full bg-ink px-7 py-4 text-center font-semibold text-bone transition-colors hover:bg-coal sm:inline-block"
                >
                  Conhecer a escolinha
                </Link>
              </div>
            </div>

            <div className="flex flex-col rounded-[1.25rem] border border-white/15 bg-coal p-6 md:p-10">
              <h2 className="font-display text-5xl font-black uppercase leading-none md:text-6xl">Competição</h2>
              <p className="mt-4 text-lg leading-relaxed text-bone/80">
                Para atletas que disputam campeonatos pelo clube, de Carazinho e
                região ou do alojamento.
              </p>
              <div className="mt-8 lg:mt-auto lg:pt-8">
                <Link
                  href="/competicao"
                  className="block rounded-full border border-bone/40 px-7 py-4 text-center font-semibold transition-colors hover:border-gold hover:text-gold sm:inline-block"
                >
                  Conhecer a competição
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HomeMotion sections={[{ id: "topo", label: "Início" }]} />
    </main>
  );
}
