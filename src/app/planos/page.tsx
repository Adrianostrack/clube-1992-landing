import type { Metadata } from "next";
import Link from "next/link";
import Photo from "../components/photo";
import HomeMotion from "../components/motion/homeMotion";
import ReservarLink from "../components/reservarLink";
import WhatsLink from "../components/whatsLink";
import {
  cabanas,
  diariaPiscina,
  formatPreco,
  hospedagem,
  multaEscolinha,
  planosEscolinha,
  planosSocio,
} from "../data/club";
import { dayUse } from "../data/dayUse";

// Página de destino dos anúncios (Meta e Google): planos primeiro, menu enxuto e botão de WhatsApp.
export const metadata: Metadata = {
  title: "Planos do Clube 1992 · Sócio e escolinha em Carazinho",
  description:
    "Seja sócio do Clube 1992, veja os planos da escolinha a partir de R$ 150 por mês e a diária para quem não é sócio. Atendimento pelo WhatsApp.",
};

const SECTIONS = [
  { id: "planos", label: "Planos" },
  { id: "diaria", label: "Diária" },
  { id: "cabanas", label: "Cabanas" },
];

export default function PlanosPage() {
  return (
    <main className="pb-24 lg:pb-0">
      {/* 1. PLANOS (sem animação de entrada: o preço aparece na hora para quem vem do anúncio) */}
      <section id="planos" className="bg-ink">
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-8 md:px-8 md:pb-28 md:pt-14">
          <h1 className="font-display text-5xl font-black uppercase leading-[0.88] md:text-8xl">
            Planos do Clube 1992
          </h1>

          <div className="mt-8 grid gap-4 md:mt-12 lg:grid-cols-12">
            {/* Sócio */}
            <div className="flex flex-col rounded-[1.25rem] bg-gold p-6 text-ink md:p-8 lg:col-span-5">
              <h2 className="font-display text-4xl font-black uppercase leading-none md:text-5xl">Sócio</h2>
              <p className="mt-3 leading-relaxed text-ink/80">
                Para frequentar o clube com a família.
              </p>
              {planosSocio.length > 0 ? (
                <ul className="mt-6 border-t border-ink/25">
                  {planosSocio.map((p) => (
                    <li key={p.nome} className="flex items-baseline justify-between gap-4 border-b border-ink/25 py-4">
                      <span>
                        <span className="block font-semibold">{p.nome}</span>
                        <span className="text-sm text-ink/70">{p.condicao}</span>
                      </span>
                      <span className="font-display text-4xl font-black leading-none">{formatPreco(p.valor)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 font-semibold">Consulte os planos e valores pelo WhatsApp.</p>
              )}
              <WhatsLink
                assunto="SOCIO"
                className="mt-6 block rounded-full bg-ink px-7 py-4 text-center font-semibold text-bone transition-colors hover:bg-coal lg:mt-auto"
              >
                Quero ser sócio
              </WhatsLink>
            </div>

            {/* Escolinha */}
            <div className="rounded-[1.25rem] bg-bone p-6 text-ink md:p-8 lg:col-span-7">
              <h2 className="font-display text-4xl font-black uppercase leading-none md:text-5xl">Escolinha de futebol</h2>
              <p className="mt-3 leading-relaxed text-ink/75">
                Para crianças e adolescentes, dos 3 aos 15 anos. Sem taxa de inscrição.
              </p>
              <ul className="mt-6 grid border-t border-ink/15 sm:grid-cols-3">
                {planosEscolinha.map((p, i) => (
                  <li
                    key={p.nome}
                    className={`flex items-center justify-between gap-4 border-b border-ink/15 py-4 sm:block sm:border-b-0 sm:py-6 ${
                      i > 0 ? "sm:border-l sm:pl-5" : ""
                    }`}
                  >
                    <span>
                      <span className="block font-semibold">{p.nome}</span>
                      <span className="block text-sm text-ink/60">{p.condicao}</span>
                    </span>
                    <span className="block whitespace-nowrap sm:mt-4">
                      <span className="font-display text-4xl font-black leading-none md:text-5xl">{formatPreco(p.valor)}</span>
                      <span className="text-sm text-ink/60"> por mês</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-ink/70 sm:border-t sm:border-ink/15 sm:pt-5">
                Você tem direito a uma aula gratuita. Nos planos com contrato, a
                multa para cancelar é de {formatPreco(multaEscolinha)}.
              </p>
              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                <WhatsLink
                  assunto="ESCOLINHA"
                  className="rounded-full bg-ink px-7 py-4 text-center font-semibold text-bone transition-colors hover:bg-coal"
                >
                  Agendar aula gratuita
                </WhatsLink>
                <Link
                  href="/atletas#horarios"
                  className="text-center font-semibold underline decoration-gold decoration-2 underline-offset-8 hover:text-gold-dark"
                >
                  Ver turmas e horários
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DIÁRIA */}
      <section id="diaria" className="bg-bone text-ink">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12 lg:items-center">
          <Photo
            src="/img/site/pool-day.webp"
            alt="Piscina do Clube 1992 com palmeiras em um dia de sol"
            className="aspect-[4/3] rounded-[1.25rem] lg:col-span-6"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 data-split className="font-display text-5xl font-black uppercase leading-[0.9] md:text-7xl">
              Não é sócio? Pague a diária.
            </h2>
            <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-ink/15 py-6">
              <div className="flex flex-col justify-between">
                <dt className="text-sm text-ink/60">Homens</dt>
                <dd className="mt-1 font-display text-6xl font-black leading-none">{formatPreco(diariaPiscina.homem)}</dd>
              </div>
              <div className="flex flex-col justify-between">
                <dt className="text-sm text-ink/60">Mulheres e crianças até {diariaPiscina.idadeCrianca} anos</dt>
                <dd className="mt-1 font-display text-6xl font-black leading-none">{formatPreco(diariaPiscina.reduzida)}</dd>
              </div>
            </dl>
            <p className="mt-5 leading-relaxed text-ink/75">
              Day use por pessoa, {dayUse.dias}, {dayUse.horario}. Vale na
              temporada da piscina, {dayUse.temporada}.
            </p>
            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
              <ReservarLink
                piscina
                className="rounded-full bg-ink px-7 py-4 text-center font-semibold text-bone transition-colors hover:bg-coal"
              >
                Chamar no WhatsApp
              </ReservarLink>
              <Link
                href="/day-use"
                className="text-center font-semibold underline decoration-gold decoration-2 underline-offset-8 hover:text-gold-dark"
              >
                Como funciona o day use
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CABANAS (bloco separado) */}
      <section id="cabanas" className="bg-coal">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 data-split className="font-display text-5xl font-black uppercase leading-[0.9] md:text-7xl">
                As 5 cabanas
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-bone/75">
                Para dormir dentro do clube, com piscina e academia
                incluídas. A partir de {formatPreco(hospedagem.diaria1)} por noite.
              </p>
            </div>
            <Link
              href="/cabanas"
              className="rounded-full border border-bone/40 px-7 py-4 text-center font-semibold transition-colors hover:border-gold hover:text-gold"
            >
              Ver as cabanas
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-5">
            {cabanas.map((c, i) => (
              <Link
                key={c.id}
                href={`/cabanas#cabana-${i + 1}`}
                className={i === 0 ? "col-span-2 md:col-span-1" : ""}
              >
                <Photo
                  src={c.photos[0]}
                  alt={`Interior da ${c.name}`}
                  className="aspect-[4/3] rounded-[1rem] md:aspect-[3/4]"
                  sizes="(min-width: 768px) 20vw, 50vw"
                />
                <span className="mt-3 block font-semibold">{c.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BOTÃO FIXO NO CELULAR */}
      <div className="sticky-reservar fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-ink/95 p-3 backdrop-blur lg:hidden">
        <WhatsLink assunto="SOCIO" className="block rounded-full bg-gold py-4 text-center font-semibold text-ink">
          Quero ser sócio
        </WhatsLink>
      </div>

      <HomeMotion sections={SECTIONS} />
    </main>
  );
}
