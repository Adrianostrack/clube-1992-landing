"use client";
import { useEffect, useState } from "react";
import { hojeEmBrasilia } from "../data/dayUse";

// Mostra o conteúdo só até a data informada, inclusive. O site é estático, então a conta
// é feita no build (prop "hoje") e refeita no navegador de quem visita.
export default function AteData({ ate, hoje, children }: { ate: string; hoje: string; children: React.ReactNode }) {
  const [agora, setAgora] = useState(hoje);
  useEffect(() => setAgora(hojeEmBrasilia()), []);
  return agora <= ate ? <>{children}</> : null;
}
