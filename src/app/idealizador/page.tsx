import type { Metadata } from "next";
import Link from "next/link";
import HomeMotion from "../components/motion/homeMotion";
import Photo from "../components/photo";
import { idealizador } from "../data/club";

export const metadata: Metadata = {
  title: "Adriano Strack, idealizador do Clube 1992",
  description:
    "A trajetória de Adriano Strack no futebol, de Carazinho ao exterior, e a criação do Clube 1992.",
};

const SECTIONS = [{ id: "topo", label: "Trajetória" }];

const trajetoria: {
  titulo: string;
  texto: string;
  foto?: { src: string; alt: string; legenda: string };
}[] = [
  {
    titulo: "Carazinho e Caxias do Sul",
    texto:
      "Adriano nasceu em Carazinho, no Rio Grande do Sul. Saiu de casa aos 10 anos para jogar no Juventude, em Caxias do Sul, onde morou até os 15.",
  },
  {
    titulo: "Profissional",
    texto: "Aos 17 anos, assinou o primeiro contrato profissional com o Juventude. Depois, jogou três anos na Chapecoense.",
  },
  {
    titulo: "Exterior",
    texto: "Aos 21 anos, foi para fora do país. Jogou na Croácia, na Bósnia e na Sérvia, e também passou pela Indonésia.",
    foto: {
      src: "/img/idealizador/camisa-indonesia.webp",
      alt: "Camisa 10 do Mitra Kukar com o nome Adriano Strack, emoldurada em uma parede de tijolos",
      legenda: "Camisa do Mitra Kukar, da Indonésia, exposta no alojamento do clube.",
    },
  },
  {
    titulo: "Clube 1992",
    texto:
      "Por volta dos 26 anos, criou o Clube 1992 em Carazinho e deu uma pausa na carreira profissional. Hoje o clube é federado na CBF e na Federação Gaúcha.",
  },
];

export default function IdealizadorPage() {
  return (
    <main>
      <section id="topo" className="bg-bone text-ink">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:px-8 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h1 data-split className="font-display text-7xl font-black uppercase leading-[0.84] md:text-9xl">
                {idealizador.nome}
              </h1>
              <p className="mt-6 max-w-sm text-lg leading-relaxed text-ink/75">
                Idealizador do Clube 1992.
              </p>
              {idealizador.foto && (
                <Photo
                  src={idealizador.foto}
                  alt={idealizador.nome}
                  className="mt-8 aspect-[4/5] rounded-[1.25rem]"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  priority
                />
              )}
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ol className="border-t border-ink/20">
              {trajetoria.map((t) => (
                <li key={t.titulo} data-fade className="border-b border-ink/20 py-8">
                  <h2 className="font-display text-4xl font-extrabold uppercase leading-none md:text-5xl">{t.titulo}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-ink/80">{t.texto}</p>
                  {t.foto && (
                    <figure className="mt-6 max-w-xs">
                      <Photo src={t.foto.src} alt={t.foto.alt} className="aspect-[6/5] rounded-[1rem]" sizes="320px" />
                      <figcaption className="mt-3 text-sm text-ink/65">{t.foto.legenda}</figcaption>
                    </figure>
                  )}
                </li>
              ))}
            </ol>
            {idealizador.mostrarProjetos && (
              <p className="mt-8 text-lg leading-relaxed text-ink/80">
                Também criou o AACCESON, plataforma de gestão para clubes e
                associações, e o 10 App Football, de artes esportivas com
                inteligência artificial.
              </p>
            )}
            <Link
              href="/atletas"
              className="mt-10 inline-block rounded-full bg-ink px-7 py-4 text-center font-semibold text-bone transition-colors hover:bg-coal"
            >
              Ver o futebol do 1992
            </Link>
          </div>
        </div>
      </section>
      <HomeMotion sections={SECTIONS} />
    </main>
  );
}
