"use client";
import { useEffect, useState } from "react";
import { type Origem, codigoReserva, mensagemPiscina, mensagemReserva, whatsapp } from "../data/club";

const KEY = "c1992-origem";
const KEY_CAMPANHA = "c1992-campanha";

// Descobre de onde a pessoa veio e guarda na sessão. Se ela voltar por um anúncio na mesma aba, vale o anúncio.
// Google Ads: gclid/gbraid/wbraid ou utm_source=google. Instagram/Meta: fbclid ou utm_source=ig/instagram/facebook/meta (e variações como meta_ads).
export function detectarOrigem(): Origem {
  const p = new URLSearchParams(window.location.search);
  const src = (p.get("utm_source") || p.get("origem") || "").toLowerCase();
  let origem: Origem = "SITE";
  if (p.has("gclid") || p.has("gbraid") || p.has("wbraid") || /google|gads|adwords/.test(src)) origem = "GADS";
  else if (p.has("fbclid") || /^(ig|instagram|facebook|fb|meta)([_\-\s]|$)/.test(src)) origem = "IG";
  try {
    if (origem === "SITE") return (sessionStorage.getItem(KEY) as Origem | null) ?? origem;
    sessionStorage.setItem(KEY, origem);
  } catch {}
  return origem;
}

// utm_source e utm_campaign do anúncio, guardados na sessão para seguir a pessoa até o clique no WhatsApp.
// Um link novo com UTM substitui o anterior.
export type Campanha = { source: string; campaign: string };
export function detectarCampanha(): Campanha {
  const p = new URLSearchParams(window.location.search);
  const daUrl = { source: p.get("utm_source") ?? "", campaign: p.get("utm_campaign") ?? "" };
  try {
    if (daUrl.source || daUrl.campaign) sessionStorage.setItem(KEY_CAMPANHA, JSON.stringify(daUrl));
    else return JSON.parse(sessionStorage.getItem(KEY_CAMPANHA) ?? "null") ?? daUrl;
  } catch {}
  return daUrl;
}

export function useOrigem(): Origem {
  const [origem, setOrigem] = useState<Origem>("SITE");
  useEffect(() => setOrigem(detectarOrigem()), []);
  return origem;
}

// Botão/link de reserva com a mensagem padrão; o código de origem fica no data-codigo
export default function ReservarLink({
  cabana,
  piscina,
  className,
  children,
  magnetic,
}: {
  cabana?: number;
  piscina?: boolean; // diária da piscina (day use) em vez de cabana
  className?: string;
  children: React.ReactNode;
  magnetic?: boolean;
}) {
  const origem = useOrigem();
  return (
    <a
      data-magnetic={magnetic || undefined}
      href={whatsapp(piscina ? mensagemPiscina : mensagemReserva(cabana))}
      data-codigo={piscina ? `${origem}-PISCINA` : codigoReserva(origem, cabana)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}
