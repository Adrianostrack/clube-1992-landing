"use client";
import Image from "next/image";
import { useState } from "react";
import { REEL_ID } from "../data/dayUse";

// Reel do day use. O player do Instagram só carrega depois do clique:
// a página abre mais rápido e a Meta não recebe nada do player antes disso.
export default function ReelDayUse() {
  const [aberto, setAberto] = useState(false);
  return (
    <div>
      <div className={`relative aspect-[9/17] overflow-hidden rounded-[1.25rem] ${aberto ? "bg-white" : "bg-coal"}`}>
        {aberto ? (
          <iframe
            title="Vídeo do day use do Clube 1992 no Instagram"
            src={`https://www.instagram.com/reel/${REEL_ID}/embed/`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            onClick={() => setAberto(true)}
            className="group absolute inset-0 block h-full w-full text-left"
            aria-label="Abrir o vídeo do day use, 1 minuto"
          >
            <Image
              src="/img/site/pool-day.webp"
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 28vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 flex items-center gap-4 p-5 md:p-6">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gold text-ink transition-colors group-hover:bg-bone">
                <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden>
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              </span>
              <span className="text-bone">
                <span className="block font-display text-3xl font-extrabold uppercase leading-none">Ver o vídeo</span>
                <span className="mt-1 block text-sm text-bone/75">Um minuto com o Adriano</span>
              </span>
            </span>
          </button>
        )}
      </div>
      <a
        href={`https://www.instagram.com/reel/${REEL_ID}/`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block text-sm underline underline-offset-4 opacity-70 hover:opacity-100"
      >
        Abrir no Instagram ↗
      </a>
    </div>
  );
}
