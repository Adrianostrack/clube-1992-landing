type Data = { quando: string; oque: string };

// Datas da temporada em lista. Herda a cor do texto, serve em fundo claro e escuro.
export default function DatasTemporada({ datas, className = "" }: { datas: Data[]; className?: string }) {
  return (
    <dl className={`border-t border-gold/40 ${className}`}>
      {datas.map((d) => (
        <div key={d.quando} className="border-b border-gold/40 py-5">
          <dt className="font-display text-2xl font-extrabold uppercase leading-none">{d.quando}</dt>
          <dd className="mt-2 leading-relaxed opacity-75">{d.oque}</dd>
        </div>
      ))}
    </dl>
  );
}
