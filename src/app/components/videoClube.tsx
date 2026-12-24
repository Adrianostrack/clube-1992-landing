"use client";
import Image from "next/image";
import { useState } from "react";
import { CAPA_VIDEO, VIDEO_ALOJAMENTO_ID } from "../data/club";

// Vídeo do Adriano. O player do YouTube só carrega depois do play:
// a página abre mais rápido e o Google não recebe nada antes do clique.
export default function VideoClube() {
  const [tocando, setTocando] = useState(false);
  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded-[1.25rem] bg-coal">
        {tocando ? (
          <iframe
            title="Vídeo de apresentação do alojamento do Clube 1992"
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ALOJAMENTO_ID}?autoplay=1&rel=0`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            onClick={() => setTocando(true)}
            className="group absolute inset-0 block h-full w-full text-left"
            aria-label="Assistir ao vídeo de apresentação, 12 minutos"
          >
            <Image
              src={CAPA_VIDEO}
              alt=""
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/10" />
            <span className="absolute inset-x-0 bottom-0 flex items-center gap-4 p-5 md:p-8">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gold text-ink transition-colors group-hover:bg-bone">
                <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden>
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              </span>
              <span className="text-bone">
                <span className="block font-display text-2xl font-extrabold uppercase leading-none md:text-4xl">
                  Assistir ao vídeo
                </span>
                <span className="mt-1 block text-sm text-bone/75">Adriano Strack mostra o clube · cerca de 12 min</span>
              </span>
            </span>
          </button>
        )}
      </div>
      <a
        href={`https://www.youtube.com/watch?v=${VIDEO_ALOJAMENTO_ID}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block text-sm underline underline-offset-4 opacity-70 hover:opacity-100"
      >
        Abrir no YouTube ↗
      </a>
    </div>
  );
}
