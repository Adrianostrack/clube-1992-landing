"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const ABRE = 10 * 60;
const FECHA = 20 * 60;
const LIMPEZA = [12 * 60, 13 * 60 + 30];

// Efeitos próprios da página de day use (os gerais, como títulos e fotos, vêm do HomeMotion).
// Precisa ficar antes do HomeMotion no JSX. Com "reduzir movimento" ligado, nada disso roda.
export default function DayUseMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", (ctx) => {
      /* ---------- TOPO: letras sobem de dentro da água ---------- */
      const titulo = SplitText.create("[data-du-titulo]", { type: "chars", mask: "chars" });
      const intro = gsap
        .timeline({ paused: true })
        .from(titulo.chars, { yPercent: 110, duration: 1.3, ease: "expo.out", stagger: 0.06 })
        .from("[data-du-intro]", { y: 30, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.1 }, 0.35)
        .from("[data-du-video]", { yPercent: 12, opacity: 0, duration: 1.3, ease: "expo.out" }, 0.2);
      const tocar = () => intro.play();
      if (document.documentElement.dataset.loaded === "1") tocar();
      else document.addEventListener("preloader:done", tocar, { once: true });

      /* ---------- PREÇOS: as pulseiras entram pela borda da tela ---------- */
      gsap.utils.toArray<HTMLElement>("[data-pulseira]").forEach((el, i) => {
        gsap.from(el, {
          xPercent: 70 + i * 12,
          rotation: 3,
          transformOrigin: "100% 50%",
          ease: "power2.out",
          scrollTrigger: { trigger: el.parentElement, start: "top 100%", end: "top 62%", scrub: 0.7 },
        });
      });

      /* ---------- SEMANA: os dias abertos enchem de baixo para cima ---------- */
      gsap.from("[data-dia-aberto]", {
        scaleY: 0,
        transformOrigin: "50% 100%",
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: "[data-semana]", start: "top 82%", once: true },
      });

      /* ---------- O DIA NO CLUBE: a rolagem move o relógio das 10h às 20h ---------- */
      const dia = document.querySelector<HTMLElement>("[data-relogio-area]");
      const relogio = document.querySelector<HTMLElement>("[data-relogio]");
      if (dia && relogio) {
        const fotos = gsap.utils.toArray<HTMLElement>("[data-foto-dia]");
        const avisos = gsap.utils.toArray<HTMLElement>("[data-aviso]");
        const original = relogio.innerHTML;
        relogio.innerHTML = "<span></span><span></span><i>h</i><span></span><span></span>";
        const casas = Array.from(relogio.querySelectorAll("span"));
        const setBarra = gsap.quickSetter("[data-barra]", "scaleX");
        let atual = -1;

        const mostrar = (minutos: number) => {
          const m = Math.round(minutos / 5) * 5;
          const texto = String(Math.floor(m / 60)).padStart(2, "0") + String(m % 60).padStart(2, "0");
          casas.forEach((c, i) => {
            if (c.textContent !== texto[i]) c.textContent = texto[i];
          });
          const fase = m >= FECHA ? 3 : m >= LIMPEZA[1] ? 2 : m >= LIMPEZA[0] ? 1 : 0;
          if (fase === atual) return;
          atual = fase;
          avisos.forEach((a, i) =>
            gsap.to(a, {
              autoAlpha: i === fase ? 1 : 0,
              y: i === fase ? 0 : i < fase ? -24 : 24,
              duration: 0.45,
              ease: "power3.out",
              overwrite: true,
            })
          );
          // Piscina fechada para limpeza: a foto apaga
          gsap.to("[data-fotos-dia]", {
            filter: fase === 1 ? "grayscale(1) brightness(0.45)" : "grayscale(0) brightness(1)",
            duration: 0.6,
            ease: "power2.out",
            overwrite: true,
          });
        };

        const hora = { m: ABRE };
        const total = FECHA - ABRE;
        const em = (minuto: number) => (minuto - ABRE) / total; // posição na timeline, de 0 a 1
        const linha = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: dia, start: "top top", end: "bottom bottom", scrub: 0.4 },
        });
        linha.to(
          hora,
          {
            m: FECHA,
            duration: 1,
            onUpdate: () => {
              mostrar(hora.m);
              setBarra((hora.m - ABRE) / total);
            },
          },
          0
        );
        // As fotos seguintes sobem como nível de água
        const subidas = [em(LIMPEZA[0] + 20), em(16 * 60 + 45)];
        fotos.slice(1).forEach((f, i) => {
          linha.fromTo(
            f,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.12, ease: "power1.inOut" },
            subidas[i]
          );
        });
        mostrar(ABRE);
        setBarra(0);
        ctx.add(() => () => {
          relogio.innerHTML = original;
        });
      }

      /* ---------- COMO FUNCIONA: a linha desce junto com a leitura ---------- */
      const passos = document.querySelector<HTMLElement>("[data-passos]");
      if (passos) {
        gsap.from("[data-passos-linha]", {
          scaleY: 0,
          transformOrigin: "50% 0%",
          ease: "none",
          scrollTrigger: { trigger: passos, start: "top 60%", end: "bottom 60%", scrub: 0.4 },
        });
        gsap.utils.toArray<HTMLElement>("[data-passo]").forEach((el) => {
          gsap.from(el, {
            opacity: 0.3,
            duration: 0.4,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 62%", toggleActions: "play none none reverse" },
          });
        });
      }

      /* ---------- QUIOSQUES: os números pousam sobre os telhados na foto aérea ---------- */
      gsap.from("[data-marcador]", {
        scale: 0,
        y: -40,
        duration: 0.8,
        ease: "back.out(1.8)",
        stagger: 0.12,
        scrollTrigger: { trigger: "[data-aerea]", start: "top 55%", once: true },
      });

      return () => document.removeEventListener("preloader:done", tocar);
    });
  });

  return null;
}
