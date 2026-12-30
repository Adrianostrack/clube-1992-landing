import { aplicativo } from "../data/club";

// Links do aplicativo do clube. Só aparece a loja que tem link em data/club.ts.
export default function AppClube({ className = "" }: { className?: string }) {
  const lojas = [
    { nome: "App Store", href: aplicativo.appStore },
    { nome: "Google Play", href: aplicativo.googlePlay },
  ].filter((l) => l.href);

  return (
    <div className={className}>
      <h3 className="font-display text-3xl font-extrabold uppercase leading-none text-gold">Aplicativo do clube</h3>
      <p className="mt-3 max-w-md leading-relaxed text-bone/80">
        Todos os atletas usam o aplicativo do Clube 1992 para acessar a conta e
        conferir as mensalidades.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        {lojas.map((l) => (
          <a
            key={l.nome}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-bone/40 px-6 py-3 font-semibold transition-colors hover:border-gold hover:text-gold"
          >
            Baixar na {l.nome}
          </a>
        ))}
      </div>
    </div>
  );
}
