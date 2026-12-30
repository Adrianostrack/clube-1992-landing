import type { Metadata } from "next";
import Link from "next/link";
import DatasTemporada from "../components/datasTemporada";
import PlanosGrade from "../components/planosGrade";
import WhatsLink from "../components/whatsLink";
import { WHATSAPP_ESPORTES_DISPLAY, competicao, datasTemporada, planosCompeticao } from "../data/club";

// Link para mandar ao atleta: planos e botão do Departamento de Esportes, sem animação de entrada.
export const metadata: Metadata = {
  title: "Inscrição na competição · Clube 1992, Carazinho",
  description:
    "Inscrição de atletas de competição do Clube 1992 para a temporada 2027. Escolha o plano anual, semestral ou mensal e fale com o Departamento de Esportes.",
};

export default function InscricaoPage() {
  return (
    <main className="bg-ink">
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-10 md:px-8 md:pb-28 md:pt-16">
        <h1 className="max-w-4xl font-display text-6xl font-black uppercase leading-[0.86] md:text-8xl">
          Inscrição para a competição
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-bone/80">
          Temporada {competicao.temporada}, para atletas de Carazinho e região.
          Escolha o plano e chame o Departamento de Esportes no WhatsApp.
        </p>

        <div className="mt-10 rounded-[1.25rem] bg-bone p-6 text-ink md:p-10">
          <h2 className="font-display text-4xl font-black uppercase leading-none md:text-5xl">Escolha o plano</h2>
          <PlanosGrade planos={planosCompeticao} />
          <p className="mt-5 text-sm leading-relaxed text-ink/70 sm:border-t sm:border-ink/15 sm:pt-5">
            A mensalidade vence todo dia 10 e é paga por Pix. Inscrição na
            federação, torneios e campeonatos têm valores à parte, explicados
            nas reuniões antes da competição.
          </p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <WhatsLink
              assunto="INSCRICAO"
              className="rounded-full bg-ink px-7 py-4 text-center font-semibold text-bone transition-colors hover:bg-coal"
            >
              Fazer inscrição pelo WhatsApp
            </WhatsLink>
            <p className="text-center text-sm text-ink/70 sm:text-left">
              Departamento de Esportes: {WHATSAPP_ESPORTES_DISPLAY}
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl font-black uppercase leading-none">Quando começa</h2>
            <DatasTemporada datas={datasTemporada.filter((d) => !d.soAlojamento)} className="mt-6" />
          </div>
          <div>
            <h2 className="font-display text-4xl font-black uppercase leading-none">Mora longe?</h2>
            <p className="mt-6 leading-relaxed text-bone/80">
              Quem fica no alojamento não paga estes planos, só o alojamento.
            </p>
            <Link
              href="/alojamento"
              className="mt-5 inline-block font-semibold underline decoration-gold decoration-2 underline-offset-8 hover:text-gold"
            >
              Ver valor e rotina do alojamento
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
