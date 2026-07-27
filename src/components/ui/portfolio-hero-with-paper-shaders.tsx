"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Dithering } from "@paper-design/shaders-react";
import { GooeyText } from "@/components/ui/gooey-text-morphing";
import { enlaces, habilidades, perfil, proyectos, trayectoria } from "@/data/perfil";

const formas = ["simplex", "warp", "dots", "sphere"] as const;

export default function ResumePage() {
  const [modoOscuro, setModoOscuro] = useState(true);
  const [indiceForma, setIndiceForma] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndiceForma((i) => (i + 1) % formas.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const suave = modoOscuro ? "text-white/50" : "text-black/50";
  const cuerpo = modoOscuro ? "text-white/70" : "text-black/70";
  const borde = modoOscuro ? "border-white/10" : "border-black/10";
  const rayas = {
    backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 6px, ${
      modoOscuro ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"
    } 6px, ${modoOscuro ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"} 7px)`,
  };

  return (
    <div
      className={`min-h-[100dvh] transition-colors ${
        modoOscuro ? "bg-[#0b0b0d] text-white" : "bg-white text-black"
      }`}
    >
      <header className="relative h-[44dvh] min-h-[340px] overflow-hidden">
        <Dithering
          style={{ height: "100%", width: "100%" }}
          colorBack={modoOscuro ? "hsl(240, 6%, 5%)" : "hsl(0, 0%, 100%)"}
          colorFront={modoOscuro ? "hsl(158, 64%, 52%)" : "hsl(158, 45%, 40%)"}
          shape={formas[indiceForma]}
          type="4x4"
          pxSize={3}
          offsetX={0}
          offsetY={0}
          scale={0.8}
          rotation={0}
          speed={0.1}
        />

        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6">
          <h1
            className={`rounded-full px-4 py-2 font-mono text-lg backdrop-blur-md ${
              modoOscuro ? "bg-black/40" : "bg-white/50"
            }`}
          >
            Rogelio<span className="text-emerald-400"> Zuriaga</span>
          </h1>
          <button
            type="button"
            onClick={() => setModoOscuro(!modoOscuro)}
            className={`rounded-full p-2.5 backdrop-blur-md transition-colors active:scale-[0.94] ${
              modoOscuro ? "bg-black/40 hover:bg-black/60" : "bg-white/50 hover:bg-white/70"
            }`}
            aria-label={modoOscuro ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
          >
            {modoOscuro ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 pb-20">
        <div
          className={`relative -mt-16 h-36 w-36 overflow-hidden rounded-full border-4 ${
            modoOscuro ? "border-[#0b0b0d] bg-[#101013]" : "border-white bg-zinc-100"
          }`}
        >
          {perfil.foto ? (
            <Image
              src={perfil.foto}
              alt={`Foto de ${perfil.nombre}`}
              fill
              sizes="144px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center" style={rayas}>
              <span className="font-display text-3xl tracking-widest text-emerald-400/70">
                RZ
              </span>
            </div>
          )}
        </div>

        <div className="mt-8">
          <h2 className="sr-only">{perfil.nombre}</h2>
          <GooeyText
            texts={perfil.nombreAnimado}
            morphTime={1}
            cooldownTime={2}
            className="h-10 md:h-16 [&>div]:justify-start"
            textClassName={`whitespace-nowrap text-left font-display text-4xl font-semibold leading-none tracking-tighter md:text-6xl ${
              modoOscuro ? "text-white" : "text-black"
            }`}
          />
          <p className={`mt-4 font-mono text-sm md:text-base ${suave}`}>
            {perfil.rol} · {perfil.ubicacion}
          </p>
        </div>

        <p className={`mt-8 max-w-[65ch] text-base leading-relaxed ${cuerpo}`}>
          {perfil.resumen}
        </p>

        <section className="mt-16">
          <p className={`mb-6 font-mono text-xs uppercase tracking-widest ${suave}`}>
            Trayectoria
          </p>
          <div className="space-y-6">
            {trayectoria.map((hito) => (
              <div key={hito.titulo} className="grid gap-x-8 gap-y-1 sm:grid-cols-[9.5rem_1fr]">
                <span className={`font-mono text-sm ${suave}`}>{hito.periodo}</span>
                <div>
                  <p className="font-display text-xl font-medium tracking-tight">
                    {hito.titulo}
                  </p>
                  <p className={`mt-0.5 text-sm ${suave}`}>{hito.lugar}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <p className={`mb-6 font-mono text-xs uppercase tracking-widest ${suave}`}>
            Proyectos
          </p>
          <div className="space-y-12">
            {proyectos.map((proyecto) => (
              <article key={proyecto.nombre} className="group grid gap-5 md:grid-cols-[17rem_1fr]">
                <div className={`relative aspect-video overflow-hidden rounded-xl border ${borde}`}>
                  {proyecto.imagen ? (
                    <Image
                      src={proyecto.imagen}
                      alt={`Captura de ${proyecto.nombre}`}
                      fill
                      sizes="(min-width: 768px) 17rem, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full flex-col items-center justify-center gap-2 transition-transform duration-500 group-hover:scale-[1.04]"
                      style={rayas}
                    >
                      <span className="font-display text-4xl text-emerald-400/60">
                        {proyecto.nombre.charAt(0)}
                      </span>
                      <span className={`font-mono text-[10px] uppercase tracking-widest ${suave}`}>
                        Captura pendiente
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-6">
                    <p className="font-display text-2xl font-medium tracking-tight">
                      {proyecto.nombre}
                    </p>
                    <span className={`font-mono text-sm ${suave}`}>{proyecto.anio}</span>
                  </div>
                  {proyecto.logro && (
                    <p
                      className={`mt-1 text-sm font-medium ${
                        modoOscuro ? "text-emerald-400/90" : "text-emerald-700"
                      }`}
                    >
                      {proyecto.logro}
                    </p>
                  )}
                  <p className={`mt-3 text-base leading-relaxed ${cuerpo}`}>
                    {proyecto.descripcion}
                  </p>
                  <p className={`mt-3 font-mono text-xs ${suave}`}>
                    {proyecto.etiquetas.join(" · ")}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <p className={`mb-6 font-mono text-xs uppercase tracking-widest ${suave}`}>Stack</p>
          <div className="space-y-3">
            {habilidades.map(({ grupo, elementos }) => (
              <div key={grupo} className="grid gap-x-8 gap-y-0.5 sm:grid-cols-[9.5rem_1fr]">
                <span className={`font-mono text-sm ${suave}`}>{grupo}</span>
                <p className="text-base">{elementos.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>

        <footer
          className={`mt-20 flex flex-wrap items-center justify-between gap-4 border-t pt-8 font-mono ${borde}`}
        >
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <span className={suave}>Enlaces</span>
            <a
              href={enlaces.github}
              target="_blank"
              rel="noreferrer"
              className="underline-offset-4 transition-colors hover:underline"
            >
              GitHub
            </a>
            <a
              href={enlaces.linkedin}
              target="_blank"
              rel="noreferrer"
              className="underline-offset-4 transition-colors hover:underline"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${perfil.correo}`}
              className="underline-offset-4 transition-colors hover:underline"
            >
              Correo
            </a>
            <a
              href={`tel:${perfil.telefono.replace(/\s/g, "")}`}
              className="underline-offset-4 transition-colors hover:underline"
            >
              Teléfono
            </a>
          </div>
          <p className={`text-xs ${suave}`}>© 2026 · Hecho con Next.js</p>
        </footer>
      </main>
    </div>
  );
}
