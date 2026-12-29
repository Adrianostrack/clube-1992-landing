import type { Metadata } from "next";
import Image from "next/image";
import AteData from "../components/ateData";
import AguaTitulo from "../components/motion/aguaTitulo";
import DayUseMotion from "../components/motion/dayUseMotion";
import HomeMotion from "../components/motion/homeMotion";
import Photo from "../components/photo";
import ReelDayUse from "../components/reelDayUse";
import ReservarLink from "../components/reservarLink";
import WhatsLink from "../components/whatsLink";
import { WHATSAPP_DISPLAY, diariaPiscina, formatPreco } from "../data/club";
import {
  FIM_REVEILLON,
  MAPA_DAY_USE,
  datasEspeciais,
  dayUse,
  hojeEmBrasilia,
  observacoes,
  quiosque,
  regras,
  semana,
} from "../data/dayUse";

// Textos do documento "Day use Clube 1992: roteiro para a página do site" (28/12/2026)
export const metadata: Metadata = {
  title: "Day use em Carazinho · Piscina e academia no Clube 1992",
  description:
    "Passe o dia no Clube 1992, de quarta a domingo, das 10h às 20h. Homem acima de 15 anos R$ 40, mulher e criança até 15 anos R$ 20. Veja horários, regras e quiosques.",
};

const MAPA_EMBED =
  "https://www.google.com/maps?q=Clube+1992,+Av.+Flores+da+Cunha,+3211+-+Gl%C3%B3ria,+Carazinho+-+RS&output=embed";

const SECTIONS = [
  { id: "topo", label: "Início" },
  { id: "precos", label: "Preços" },
  { id: "horarios", label: "Dias e horários" },
  { id: "como-funciona", label: "Como funciona" },
  { id: "quiosque", label: "Quiosque" },
  { id: "regras", label: "Regras de uso" },
  { id: "fotos", label: "Fotos" },
  { id: "como-chegar", label: "Como chegar" },
];

const pulseiras = [
  { quem: "Homem", detalhe: "acima de 15 anos", valor: diariaPiscina.homem, cor: "bg-ink text-bone" },
  { quem: "Mulher", detalhe: "", valor: diariaPiscina.reduzida, cor: "bg-gold text-ink" },
  {
    quem: "Criança",
    detalhe: `até ${diariaPiscina.idadeCrianca} anos`,
    valor: diariaPiscina.reduzida,
    cor: "bg-gold-dark text-bone",
  },
];

const fotosDia = [
  { src: "/img/site/pool-day.webp", alt: "Piscina do clube com palmeiras, de manhã" },
  { src: "/img/site/pool.webp", alt: "Piscina vista de cima, com o 1992 no fundo" },
  { src: "/img/site/pool-sunset.webp", alt: "Piscina com ilha de palmeira no fim da tarde" },
];

const avisos = [
  { titulo: "Piscina aberta", texto: "O day use começa às 10h." },
  { titulo: "Piscina em limpeza", texto: "Ela fecha entre 12h e 13h30." },
  { titulo: "Piscina aberta", texto: "Das 13h30 às 20h, mesmo com chuva." },
  { titulo: "Fim do day use", texto: "Saia até as 20h." },
];

const marcasBarra = [
  { hora: "10h", left: "0%", classe: "" },
  { hora: "12h", left: "20%", classe: "-translate-x-1/2" },
  { hora: "13h30", left: "35%", classe: "-translate-x-1/2" },
  { hora: "20h", left: "100%", classe: "-translate-x-full" },
];

// Centro de cada telhado na foto aérea, em % da largura
const telhados = ["13.5%", "39%", "62.3%", "85.2%"];

const h2 = "font-display text-6xl font-black uppercase leading-[0.88] md:text-8xl";
const btnGold = "rounded-full bg-gold px-7 py-4 text-center font-semibold text-ink transition-colors hover:bg-bone";
const btnInk = "rounded-full bg-ink px-7 py-4 text-center font-semibold text-bone transition-colors hover:bg-coal";

// Não deixa o telefone quebrar no meio da linha
const comTelefone = (texto: string) => {
  const [antes, depois] = texto.split(WHATSAPP_DISPLAY);
  if (depois === undefined) return texto;
  return (
    <>
      {antes}
      <span className="whitespace-nowrap">{WHATSAPP_DISPLAY}</span>
      {depois}
    </>
  );
};

export default function DayUsePage() {
  const hoje = hojeEmBrasilia();
  const passos: React.ReactNode[] = [
    "Escolha um dia de quarta a domingo, entre 10h e 20h.",
    "Chegue à secretaria. Ela abre de segunda a sexta, das 6h às 22h, e no sábado e no domingo, das 9h às 20h.",
    comTelefone(
      `Pague na secretaria, ou antes por Pix. Para pagar antes por Pix, peça a chave no WhatsApp ${WHATSAPP_DISPLAY}.`
    ),
    "Retire a pulseira na secretaria. Quem pagou antes pelo WhatsApp mostra o comprovante do Pix e um documento com foto.",
    "Antes de entrar na piscina, passe pela ducha.",
    "Use a piscina e a academia do clube.",
    <>
      Saia até as 20h.
      <AteData ate={FIM_REVEILLON} hoje={hoje}> Nos dias 31/12 e 01/01, o clube fecha às 19h.</AteData>
    </>,
  ];

  return (
    <main className="pb-24 lg:pb-0">
      {/* 1. TOPO COM O VÍDEO */}
      <section id="topo" className="overflow-hidden bg-ink">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 pt-8 md:px-8 md:pb-28 md:pt-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <h1 className="font-display font-black uppercase">
              <AguaTitulo className="-ml-[0.035em] text-[26vw] leading-[0.95] lg:text-[clamp(11rem,18.5vw,15.5rem)]">
                <span data-du-titulo className="block whitespace-nowrap">Day use</span>
              </AguaTitulo>
              <span data-du-intro className="block text-4xl font-extrabold leading-none md:text-6xl">
                no Clube 1992
              </span>
            </h1>
            <p data-du-intro className="mt-6 max-w-xl text-lg leading-relaxed text-bone/80">
              Venha passar o dia na piscina e na academia do clube, em
              Carazinho. Não precisa ser sócio nem marcar horário.
            </p>
            <dl data-du-intro className="mt-8 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 pt-6 sm:grid-cols-[1fr_1.35fr_0.9fr]">
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-sm text-bone/60">Por pessoa</dt>
                <dd className="mt-1 font-display text-3xl font-black leading-none">
                  {formatPreco(diariaPiscina.reduzida)} ou {formatPreco(diariaPiscina.homem)}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-bone/60">Dias</dt>
                <dd className="mt-1 font-display text-3xl font-black leading-none">Quarta a domingo</dd>
              </div>
              <div>
                <dt className="text-sm text-bone/60">Horário</dt>
                <dd className="mt-1 font-display text-3xl font-black leading-none">10h às 20h</dd>
              </div>
            </dl>
          </div>
          <div data-du-video className="mx-auto w-full max-w-[22rem] lg:col-span-4 lg:ml-auto lg:mr-0">
            <ReelDayUse />
          </div>
        </div>
      </section>

      {/* 2. PREÇOS: uma pulseira para cada valor */}
      <section id="precos" className="overflow-hidden bg-bone text-ink">
        <div className="mx-auto max-w-7xl px-5 pt-20 md:px-8 md:pt-28">
          <h2 data-split className={h2}>Preços</h2>
          <p data-fade className="mt-5 max-w-md text-lg leading-relaxed text-ink/75">
            Você paga por pessoa e retira a pulseira na secretaria.
          </p>
        </div>

        <dl className="mt-10 space-y-3 pl-5 md:mt-14 md:space-y-4 md:pl-8 2xl:pl-[calc((100vw-80rem)/2+2rem)]">
          {pulseiras.map((p) => (
            <div key={p.quem}>
              <div data-pulseira className={`flex h-28 items-stretch rounded-l-[1.5rem] md:h-36 ${p.cor}`}>
                <span
                  aria-hidden
                  className="grid w-14 shrink-0 place-items-center border-r-2 border-dashed border-bone/70 md:w-24"
                >
                  <span className="-rotate-90 font-display text-2xl font-black leading-none md:text-4xl">1992</span>
                </span>
                <dt className="flex flex-1 flex-col justify-center pl-4 md:flex-none md:basis-[22rem] md:pl-8">
                  <span className="font-display text-3xl font-black uppercase leading-none md:text-5xl">{p.quem}</span>
                  {p.detalhe && <span className="mt-1 text-sm opacity-80 md:text-base">{p.detalhe}</span>}
                </dt>
                <dd className="flex items-center whitespace-nowrap pr-5 font-display text-6xl font-black leading-none md:pr-0 md:text-8xl">
                  {formatPreco(p.valor)}
                  <span className="sr-only"> por pessoa</span>
                  <span aria-hidden className="ml-4 hidden font-sans text-base font-normal opacity-80 md:inline">
                    por pessoa
                  </span>
                </dd>
                <span aria-hidden className="pulseira-furos ml-auto hidden w-40 lg:block xl:w-[18.7rem]" />
              </div>
            </div>
          ))}
        </dl>

        <div className="mx-auto max-w-7xl px-5 pb-20 pt-10 md:px-8 md:pb-28 md:pt-12">
          <ReservarLink piscina magnetic className={`block sm:inline-block ${btnInk}`}>
            Chamar no WhatsApp
          </ReservarLink>
          <dl className="mt-14 grid gap-x-12 border-t border-ink/20 md:mt-20 md:grid-cols-2">
            {observacoes.map((o) => (
              <div key={o.titulo} data-fade className="border-b border-ink/15 py-6">
                <dt className="font-display text-2xl font-extrabold uppercase leading-none">{o.titulo}</dt>
                <dd className="mt-2 leading-relaxed text-ink/75">{o.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. DIAS E HORÁRIOS */}
      <section id="horarios" className="bg-ink">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-20 md:px-8 md:pb-24 md:pt-28 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2 data-split className={h2}>Dias e horários</h2>
            <p data-fade className="mt-6 max-w-lg text-lg leading-relaxed text-bone/80">
              O day use funciona {dayUse.dias}, {dayUse.horario}. Vale na
              temporada da piscina, {dayUse.temporada}.
            </p>
          </div>
          <div className="lg:col-span-6">
            <ul data-semana className="grid grid-cols-7 gap-1.5 md:gap-2">
              {semana.map((d) => (
                <li
                  key={d.dia}
                  className={`relative h-28 overflow-hidden rounded-lg md:h-40 ${d.aberto ? "" : "dia-fechado"}`}
                >
                  {d.aberto && <span data-dia-aberto aria-hidden className="absolute inset-0 bg-gold" />}
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 bottom-2 text-center font-display text-xl font-black uppercase leading-none md:bottom-3 md:text-3xl ${
                      d.aberto ? "text-ink" : "text-bone/50"
                    }`}
                  >
                    {d.dia}
                  </span>
                  <span className="sr-only">
                    {d.nome}: {d.aberto ? "das 10h às 20h" : "day use fechado"}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-7 gap-1.5 text-sm leading-snug md:gap-2">
              <p className="col-span-2 text-bone/60">Fechado: a piscina passa por manutenção</p>
              <p className="col-span-5 font-semibold">Aberto das 10h às 20h</p>
            </div>
          </div>
        </div>

        {/* O dia no clube: a rolagem move o relógio */}
        <div data-relogio-area className="relative motion-safe:h-[340svh]">
          <div className="top-0 h-[100svh] overflow-hidden motion-safe:sticky">
            <div data-fotos-dia className="absolute inset-0 lg:left-[42%]">
              {fotosDia.map((f, i) => (
                <div key={f.src} data-foto-dia className={`absolute inset-0 ${i > 0 ? "motion-reduce:hidden" : ""}`}>
                  <Image src={f.src} alt={f.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
                </div>
              ))}
            </div>
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10 lg:bg-gradient-to-r lg:from-ink lg:from-[42%] lg:via-ink/30 lg:via-[58%] lg:to-transparent"
            />
            <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-32 pt-28 md:px-8 lg:pb-16">
              <p
                data-relogio
                aria-hidden
                className="relogio font-display text-[25vw] font-black leading-[0.85] md:text-[20vw] lg:text-[clamp(9rem,17vw,15rem)]"
              >
                10h–20h
              </p>
              <div className="relative mt-4 h-20 motion-reduce:h-auto" aria-hidden>
                {avisos.map((a, i) => (
                  <div
                    key={a.titulo + i}
                    data-aviso
                    className={`absolute inset-x-0 top-0 ${i > 0 ? "invisible motion-reduce:hidden" : "motion-reduce:static"}`}
                  >
                    <p className="font-display text-3xl font-extrabold uppercase leading-none md:text-4xl">{a.titulo}</p>
                    <p className="mt-2 text-bone/80">{a.texto}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 lg:mr-20" aria-hidden>
                <div className="relative h-3 overflow-hidden rounded-full bg-white/20">
                  <span data-barra className="absolute inset-0 origin-left bg-gold" />
                  <span className="barra-limpeza absolute inset-y-0 left-[20%] w-[15%]" />
                </div>
                <div className="relative mt-3 h-5 text-sm font-semibold">
                  {marcasBarra.map((m) => (
                    <span key={m.hora} className={`absolute ${m.classe}`} style={{ left: m.left }}>
                      {m.hora}
                    </span>
                  ))}
                </div>
              </div>
              <p className="sr-only">
                O day use vai das 10h às 20h. A piscina fecha para limpeza
                entre 12h e 13h30 e abre mesmo com chuva.
              </p>
            </div>
          </div>
        </div>

        {/* Limpeza e datas especiais */}
        <div className="bg-coal">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 md:py-24 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p data-split className="font-display text-4xl font-black uppercase leading-[0.95] md:text-5xl">
                A piscina fecha para limpeza entre 12h e 13h30. Ela abre mesmo com chuva.
              </p>
              <p data-fade className="mt-6 leading-relaxed text-bone/70">
                A academia abre de segunda a sexta, das 6h às 22h, e no
                sábado, das 9h às 17h. No domingo, fica fechada.
              </p>
            </div>
            <AteData ate={FIM_REVEILLON} hoje={hoje}>
              <div className="lg:col-span-6 lg:col-start-7">
                <h3 className="font-display text-3xl font-extrabold uppercase leading-none text-gold">
                  Datas especiais de fim de ano
                </h3>
                <ul className="mt-6 border-t border-white/15">
                  {datasEspeciais.map((d) => (
                    <AteData key={d.data} ate={d.ate} hoje={hoje}>
                      <li className="grid gap-3 border-b border-white/15 py-6 sm:grid-cols-[11rem_1fr] sm:gap-6">
                        <p>
                          <span className="block font-display text-3xl font-black leading-none">{d.data}</span>
                          <span className="mt-1 block text-sm text-bone/60">{d.dia}</span>
                        </p>
                        <p className="leading-relaxed text-bone/80">
                          <span className="block font-semibold text-bone">{d.resumo}</span>
                          {d.texto}
                        </p>
                      </li>
                    </AteData>
                  ))}
                </ul>
              </div>
            </AteData>
          </div>
        </div>
      </section>

      {/* 4. COMO FUNCIONA */}
      <section id="como-funciona" className="bg-gold text-ink">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2 data-split className={h2}>Como funciona</h2>
              <p data-fade className="mt-6 max-w-sm text-lg leading-relaxed text-ink/80">
                Se pagou antes e não pode ir, pode remarcar para outro dia. O
                valor não é devolvido.
              </p>
            </div>
          </div>
          <ol data-passos className="relative space-y-10 lg:col-span-6 lg:col-start-7 lg:space-y-14">
            <span aria-hidden className="absolute bottom-0 left-[1.6rem] top-0 w-0.5 bg-ink/20 md:left-[1.9rem]" />
            <span
              data-passos-linha
              aria-hidden
              className="absolute bottom-0 left-[1.6rem] top-0 w-0.5 bg-ink md:left-[1.9rem]"
            />
            {passos.map((p, i) => (
              <li key={i} className="relative flex gap-6">
                <span
                  aria-hidden
                  className="grid h-[3.3rem] w-[3.3rem] shrink-0 place-items-center rounded-full bg-ink font-display text-2xl font-black leading-none text-bone md:h-[3.9rem] md:w-[3.9rem] md:text-3xl"
                >
                  {i + 1}
                </span>
                <p data-passo className="pt-2.5 text-lg leading-relaxed md:pt-3 md:text-xl">{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. QUIOSQUE */}
      <section id="quiosque" className="bg-bone text-ink">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 data-split className={`${h2} lg:col-span-6`}>Quiosque</h2>
            <p data-fade className="text-lg leading-relaxed text-ink/75 lg:col-span-6">
              Quem vem com mais pessoas pode alugar um quiosque. São 4
              quiosques ao lado da piscina, de 5 x 5 metros, com churrasqueira
              e pia. Cabem até 30 pessoas.
            </p>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-12">
            <div data-aerea className="relative lg:col-span-8">
              <Photo
                src="/img/site/quiosques-aereo.webp"
                alt="Vista de cima dos quatro quiosques, enfileirados ao lado da piscina"
                className="aspect-[13/7] rounded-[1.25rem]"
                sizes="(min-width: 1024px) 66vw, 100vw"
              />
              {telhados.map((left, i) => (
                <span
                  key={left}
                  aria-hidden
                  className="absolute top-[16%] -ml-4 -mt-4 md:-ml-7 md:-mt-7"
                  style={{ left }}
                >
                  <span
                    data-marcador
                    className="grid h-8 w-8 place-items-center rounded-full bg-gold font-display text-xl font-black leading-none text-ink md:h-14 md:w-14 md:text-3xl"
                  >
                    {i + 1}
                  </span>
                </span>
              ))}
            </div>
            <Photo
              src="/img/site/hut-shadow.webp"
              alt="Quiosque de madeira com churrasqueira e pia"
              className="aspect-[4/3] rounded-[1.25rem] lg:col-span-4 lg:aspect-auto"
              sizes="(min-width: 1024px) 33vw, 100vw"
            />
          </div>

          <div className="mt-16 grid gap-14 md:mt-20 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h3 className="font-display text-4xl font-black uppercase leading-none">Valor por dia</h3>
              <table className="mt-6 w-full border-t border-ink/20 text-left">
                <caption className="sr-only">Valor do quiosque por dia</caption>
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Quem reserva</th>
                    <th scope="col">Valor do quiosque por dia</th>
                  </tr>
                </thead>
                <tbody>
                  {quiosque.precos.map((p) => (
                    <tr key={p.quem + p.quando} data-fade className="border-b border-ink/15">
                      <th scope="row" className="py-5 pr-4 font-normal">
                        <span className="block font-semibold">{p.quem}</span>
                        <span className="text-sm text-ink/65">{p.quando}</span>
                      </th>
                      <td className="whitespace-nowrap py-5 text-right font-display text-4xl font-black leading-none md:text-5xl">
                        {p.valor}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-6 leading-relaxed text-ink/75">
                O quiosque funciona de quarta a domingo, das 10h às 20h. Cada
                pessoa paga o day use normal, à parte do quiosque.
              </p>
              <AteData ate="2026-12-31" hoje={hoje}>
                <p className="mt-4 font-semibold">Dia 31/12: todos os quiosques já estão reservados.</p>
              </AteData>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <h3 className="font-display text-4xl font-black uppercase leading-none">Como reservar</h3>
              <ol className="mt-6 border-t border-ink/20">
                {quiosque.reserva.map((r, i) => (
                  <li key={r} data-fade className="flex gap-5 border-b border-ink/15 py-5">
                    <span aria-hidden className="w-5 shrink-0 font-display text-4xl font-black leading-none text-gold-dark">
                      {i + 1}
                    </span>
                    <span className="pt-1 leading-relaxed">{comTelefone(r)}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 leading-relaxed text-ink/75">
                A reserva só fica confirmada com o Pix pago na hora e o
                comprovante enviado. Não guardamos quiosque sem pagamento, nem
                com sinal, dinheiro ou pagamento na chegada.
              </p>
              <p className="mt-4 leading-relaxed text-ink/75">
                No mesmo dia, pode tentar reservar pelo WhatsApp{" "}
                <span className="whitespace-nowrap">{WHATSAPP_DISPLAY}</span>, se tiver disponibilidade.
              </p>
              <WhatsLink assunto="QUIOSQUE" magnetic className={`mt-8 block sm:inline-block ${btnInk}`}>
                Reservar quiosque no WhatsApp
              </WhatsLink>
            </div>
          </div>
        </div>
      </section>

      {/* 6. REGRAS DE USO */}
      <section id="regras" className="bg-ink">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <h2 data-split className={h2}>Regras de uso</h2>
          <div className="mt-12 grid gap-14 md:mt-16 lg:grid-cols-3 lg:gap-10">
            {regras.map((g) => (
              <div key={g.grupo}>
                <h3 className="font-display text-3xl font-extrabold uppercase leading-none text-gold">{g.grupo}</h3>
                <dl className="mt-6 border-t border-white/20">
                  {g.itens.map((r) => (
                    <div key={r.titulo} data-fade className="border-b border-white/15 py-5">
                      <dt className="text-lg font-semibold">{r.titulo}</dt>
                      <dd className="mt-1 leading-relaxed text-bone/70">{r.texto}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FOTOS */}
      <section id="fotos" className="overflow-hidden bg-coal">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <h2 data-split className={h2}>Fotos</h2>
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
            <Photo
              src="/img/site/shadow-dark.webp"
              alt="Piscina iluminada à noite, com os quiosques ao lado"
              className="col-span-2 aspect-[3/2] rounded-[1.25rem] md:col-span-8"
              sizes="(min-width: 768px) 66vw, 100vw"
              parallax
            />
            <Photo
              src="/img/site/pool-sunset.webp"
              alt="Piscina com ilha de palmeira no pôr do sol"
              className="aspect-[3/4] rounded-[1.25rem] md:col-span-4 md:aspect-auto"
              sizes="(min-width: 768px) 33vw, 50vw"
              parallax
            />
            <Photo
              src="/img/site/pool-day.webp"
              alt="Piscina com palmeiras em um dia de sol"
              className="aspect-[3/4] rounded-[1.25rem] md:col-span-4 md:aspect-auto"
              sizes="(min-width: 768px) 33vw, 50vw"
              parallax
            />
            <Photo
              src="/img/site/pool.webp"
              alt="Piscina vista de cima, com o número 1992 no fundo"
              className="col-span-2 aspect-[16/9] rounded-[1.25rem] md:col-span-8"
              sizes="(min-width: 768px) 66vw, 100vw"
              parallax
            />
          </div>
        </div>
      </section>

      {/* 8. COMO CHEGAR E CONTATO */}
      <section id="como-chegar" className="bg-ink">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 data-split className={h2}>Como chegar</h2>
            <dl className="mt-8 border-t border-white/15">
              <div className="border-b border-white/15 py-5">
                <dt className="text-sm text-bone/60">Endereço</dt>
                <dd className="mt-1 text-lg leading-relaxed">
                  Avenida Flores da Cunha, 3211, Carazinho, RS
                  <a
                    href={MAPA_DAY_USE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block font-semibold underline decoration-gold decoration-2 underline-offset-8 hover:text-gold"
                  >
                    Abrir no Google Maps ↗
                  </a>
                </dd>
              </div>
              <div className="border-b border-white/15 py-5">
                <dt className="text-sm text-bone/60">Secretaria</dt>
                <dd className="mt-1 leading-relaxed">{dayUse.secretaria}</dd>
              </div>
              <div className="border-b border-white/15 py-5">
                <dt className="text-sm text-bone/60">Perto do clube</dt>
                <dd className="mt-1 leading-relaxed">
                  Mercado em frente, e restaurante na mesma avenida, ao lado do clube.
                </dd>
              </div>
              <div className="border-b border-white/15 py-5">
                <dt className="text-sm text-bone/60">WhatsApp</dt>
                <dd className="mt-1 font-display text-4xl font-black leading-none">{WHATSAPP_DISPLAY}</dd>
              </div>
            </dl>
            <ReservarLink piscina magnetic className={`mt-8 block sm:inline-block ${btnGold}`}>
              Chamar no WhatsApp
            </ReservarLink>
          </div>
          <div className="overflow-hidden rounded-[1.25rem] border border-white/10 lg:col-span-7">
            <iframe
              title="Mapa: Clube 1992, Avenida Flores da Cunha, 3211, Carazinho"
              src={MAPA_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block aspect-[4/3] w-full grayscale-[35%] lg:aspect-auto lg:h-full"
            />
          </div>
        </div>
      </section>

      {/* BOTÃO FIXO NO CELULAR */}
      <div className="sticky-reservar fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-ink/95 p-3 backdrop-blur lg:hidden">
        <ReservarLink piscina className="block rounded-full bg-gold py-4 text-center font-semibold text-ink">
          Chamar no WhatsApp
        </ReservarLink>
      </div>

      <DayUseMotion />
      <HomeMotion sections={SECTIONS} />
    </main>
  );
}
