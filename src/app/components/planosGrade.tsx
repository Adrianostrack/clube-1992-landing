import { type Plano, formatPreco } from "../data/club";

// Planos lado a lado (empilhados no celular). Para usar sobre fundo claro.
export default function PlanosGrade({ planos }: { planos: Plano[] }) {
  return (
    <ul className="mt-6 grid border-t border-ink/15 sm:grid-cols-3">
      {planos.map((p, i) => (
        <li
          key={p.nome}
          className={`flex items-center justify-between gap-4 border-b border-ink/15 py-4 sm:flex-col sm:items-start sm:gap-0 sm:border-b-0 sm:py-6 ${
            i > 0 ? "sm:border-l sm:pl-5" : ""
          }`}
        >
          <span>
            <span className="block font-semibold">{p.nome}</span>
            <span className="block text-sm text-ink/60">{p.condicao}</span>
            {p.total && <span className="block text-sm text-ink/60">{p.total}</span>}
          </span>
          <span className="block whitespace-nowrap sm:mt-auto sm:pt-4">
            <span className="font-display text-4xl font-black leading-none md:text-5xl">{formatPreco(p.valor)}</span>
            <span className="text-sm text-ink/60"> por mês</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
