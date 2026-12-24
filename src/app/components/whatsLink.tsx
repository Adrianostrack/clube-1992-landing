"use client";
import { type Assunto, contatos, whatsapp } from "../data/club";
import { useOrigem } from "./reservarLink";

// Botão de WhatsApp por assunto; o código (ex.: IG-SOCIO) vai só para a medição
export default function WhatsLink({
  assunto,
  className,
  children,
  magnetic,
}: {
  assunto: Assunto;
  className?: string;
  children: React.ReactNode;
  magnetic?: boolean;
}) {
  const origem = useOrigem();
  return (
    <a
      data-magnetic={magnetic || undefined}
      href={whatsapp(contatos[assunto])}
      data-codigo={`${origem}-${assunto}`}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}
