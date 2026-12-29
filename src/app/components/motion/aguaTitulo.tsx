"use client";
import { useEffect, useRef } from "react";

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

// Reflexos de luz no fundo da piscina, no verde-água da foto aérea do clube.
// u_m: posição do mouse (0..1) e força da onda.
const FRAG = `
precision highp float;
uniform vec2 u_r; uniform float u_t; uniform vec3 u_m;
#define TAU 6.28318530718
void main(){
  vec2 uv = gl_FragCoord.xy / u_r.y;
  vec2 m = vec2(u_m.x * u_r.x / u_r.y, u_m.y);
  float d = distance(uv, m);
  uv += normalize(uv - m + .0001) * sin(d * 34. - u_t * 7.) * exp(-d * 5.) * .035 * u_m.z;
  float t = u_t * .45 + 23.;
  vec2 p = mod(uv * TAU * .85, TAU) - 250.;
  vec2 i = p; float c = 1.;
  for (int n = 0; n < 5; n++) {
    float k = t * (1. - 3.5 / float(n + 1));
    i = p + vec2(cos(k - i.x) + sin(k + i.y), sin(k - i.y) + cos(k + i.x));
    c += 1. / length(vec2(p.x / (sin(i.x + k) / .005), p.y / (cos(i.y + k) / .005)));
  }
  c = 1.17 - pow(c / 5., 1.4);
  float luz = pow(abs(c), 8.);
  vec3 agua = mix(vec3(.10,.60,.56), vec3(.22,.78,.71), uv.y);
  gl_FragColor = vec4(clamp(agua + luz * vec3(.75,.85,.8), 0., 1.), 1.);
}`;

// Título com a água da piscina dentro das letras. O texto é HTML de verdade: a camada preta
// com letras brancas multiplica o canvas, então só as letras deixam a água aparecer.
// Sem WebGL, as letras ficam em verde-água liso. Com "reduzir movimento", a água fica parada.
export default function AguaTitulo({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;

    const shader = (tipo: number, src: string) => {
      const s = gl.createShader(tipo)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, "u_r");
    const uT = gl.getUniformLocation(prog, "u_t");
    const uM = gl.getUniformLocation(prog, "u_m");

    const mouse = { x: 0.5, y: 0.5, forca: 0, alvo: 0 };
    const desenhar = (ms: number) => {
      mouse.forca += (mouse.alvo - mouse.forca) * 0.06;
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, ms / 1000);
      gl.uniform3f(uM, mouse.x, mouse.y, mouse.forca);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const parado = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let visivel = true;
    const loop = (ms: number) => {
      desenhar(ms);
      raf = requestAnimationFrame(loop);
    };
    const atualizar = () => {
      cancelAnimationFrame(raf);
      if (visivel && !parado.matches) raf = requestAnimationFrame(loop);
      else desenhar(8000);
    };

    const ro = new ResizeObserver(() => {
      // resolução menor que a da tela basta: a água é difusa e as letras são recortadas pelo texto
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * 0.75));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * 0.75));
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (parado.matches) desenhar(8000);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
      atualizar();
    });
    io.observe(canvas);
    parado.addEventListener("change", atualizar);

    const mover = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - r.left) / r.width;
      mouse.y = 1 - (e.clientY - r.top) / r.height;
      mouse.alvo = 1;
    };
    const sair = () => (mouse.alvo = 0);
    const caixa = canvas.parentElement!;
    caixa.addEventListener("pointermove", mover);
    caixa.addEventListener("pointerleave", sair);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      parado.removeEventListener("change", atualizar);
      caixa.removeEventListener("pointermove", mover);
      caixa.removeEventListener("pointerleave", sair);
    };
  }, []);

  return (
    <span className={`relative isolate block mix-blend-lighten ${className}`}>
      <canvas ref={ref} aria-hidden className="absolute inset-px h-[calc(100%-2px)] w-[calc(100%-2px)] bg-[#2fae9f]" />
      <span className="relative block bg-black text-white mix-blend-multiply">{children}</span>
    </span>
  );
}
