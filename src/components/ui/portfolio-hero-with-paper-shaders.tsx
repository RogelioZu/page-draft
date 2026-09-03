"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Dithering } from "@paper-design/shaders-react";
import { GooeyText } from "@/components/ui/gooey-text-morphing";
import {
  enlaces,
  experiencia,
  logros,
  navegacion,
  perfil,
  proyectos,
  trayectoria,
} from "@/data/perfil";

const formas = ["simplex", "warp", "dots", "sphere"] as const;

type EstilosEncabezado = {
  numero: string;
  titulo: string;
  acento: string;
  suave: string;
  regla: string;
};

function EncabezadoSeccion({
  numero,
  titulo,
  acento,
  suave,
  regla,
}: EstilosEncabezado) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <span className={`font-mono text-xs ${acento}`}>
        {numero}
      </span>
      <span className={`font-mono text-xs uppercase tracking-widest ${suave}`}>
        {titulo}
      </span>
      <span className={`h-px flex-grow ${regla}`} />
    </div>
  );
}

export default function ResumePage() {
  const [modoOscuro, setModoOscuro] = useState(true);
  const [indiceForma, setIndiceForma] = useState(0);
  const [compacta, setCompacta] = useState(false);
  const [seccionActiva, setSeccionActiva] = useState<string | null>(null);
  const [menuAbierto, setMenuAbierto] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setIndiceForma((i) => (i + 1) % formas.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  // La barra se compacta en cuanto la cabecera deja de verse.
  useEffect(() => {
    const alHacerScroll = () => setCompacta(window.scrollY > 320);
    alHacerScroll();
    window.addEventListener("scroll", alHacerScroll, { passive: true });
    return () => window.removeEventListener("scroll", alHacerScroll);
  }, []);

  // Marca en la barra la sección que se está leyendo.
  useEffect(() => {
    const secciones = navegacion
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (secciones.length === 0) return;

    const observador = new IntersectionObserver(
      (entradas) => {
        const visible = entradas
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setSeccionActiva(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px" },
    );

    secciones.forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, []);

  const suave = modoOscuro ? "text-white/50" : "text-black/50";
  const cuerpo = modoOscuro ? "text-white/70" : "text-black/70";
  const borde = modoOscuro ? "border-white/10" : "border-black/10";
  const acento = modoOscuro ? "text-emerald-400" : "text-emerald-700";
  const regla = modoOscuro ? "bg-white/10" : "bg-black/10";
  const pastilla = modoOscuro ? "bg-black/40" : "bg-white/50";
  const superficie = modoOscuro
    ? "bg-[#0b0b0d]/85 border-b border-white/10"
    : "bg-white/85 border-b border-black/10";
  const rayas = {
    backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 6px, ${
      modoOscuro ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"
    } 6px, ${modoOscuro ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"} 7px)`,
  };

  const IconoTema = modoOscuro ? (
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
  );

  return (
    <div
      className={`min-h-[100dvh] transition-colors ${
        modoOscuro ? "bg-[#0b0b0d] text-white" : "bg-white text-black"
      }`}
    >
      {/* ============ BARRA DE NAVEGACIÓN ============ */}
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          compacta ? `${superficie} backdrop-blur-md` : "bg-transparent"
        }`}
      >
        <div
          className={`flex items-center justify-between gap-4 px-6 transition-all duration-300 md:px-10 ${
            compacta ? "py-2.5" : "py-5"
          }`}
        >
          <a
            href="#inicio"
            className={`rounded-full font-mono transition-all duration-300 ${
              compacta
                ? "px-0 py-0 text-base"
                : `px-4 py-2.5 text-lg backdrop-blur-md ${pastilla}`
            }`}
          >
            Rogelio<span className="text-emerald-400"> Zuriaga</span>
          </a>

          <div
            className={`hidden items-center gap-1 rounded-full p-2 backdrop-blur-md transition-colors md:flex ${
              compacta ? "bg-transparent" : pastilla
            }`}
          >
            {navegacion.map(({ id, etiqueta }) => {
              const activa = seccionActiva === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={activa ? "true" : undefined}
                  className={`rounded-full px-3.5 py-2 font-mono text-xs uppercase tracking-[0.06em] transition-colors ${
                    activa
                      ? "bg-emerald-400/12 text-emerald-400"
                      : modoOscuro
                        ? "text-white/60 hover:text-white"
                        : "text-black/60 hover:text-black"
                  }`}
                >
                  {etiqueta}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setModoOscuro(!modoOscuro)}
              className={`flex h-11 w-11 items-center justify-center rounded-full backdrop-blur-md transition-colors active:scale-[0.94] ${
                compacta
                  ? modoOscuro
                    ? "bg-white/6 hover:bg-white/12"
                    : "bg-black/5 hover:bg-black/10"
                  : pastilla
              }`}
              aria-label={
                modoOscuro ? "Cambiar a tema claro" : "Cambiar a tema oscuro"
              }
            >
              {IconoTema}
            </button>

            <button
              type="button"
              onClick={() => setMenuAbierto((v) => !v)}
              aria-expanded={menuAbierto}
              aria-label="Abrir el menú de secciones"
              className={`flex h-11 w-11 items-center justify-center rounded-full backdrop-blur-md transition-colors active:scale-[0.94] md:hidden ${
                compacta
                  ? modoOscuro
                    ? "bg-white/6 hover:bg-white/12"
                    : "bg-black/5 hover:bg-black/10"
                  : pastilla
              }`}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                {menuAbierto ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuAbierto && (
          <div
            className={`flex flex-col px-6 pb-4 backdrop-blur-md md:hidden ${
              compacta ? "" : superficie
            }`}
          >
            {navegacion.map(({ id, etiqueta }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuAbierto(false)}
                className={`border-b py-3.5 font-mono text-sm uppercase tracking-[0.06em] last:border-b-0 ${borde} ${
                  seccionActiva === id ? acento : suave
                }`}
              >
                {etiqueta}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* ============ CABECERA CON SHADER ============ */}
      <header
        id="inicio"
        className="relative h-[44dvh] min-h-[340px] overflow-hidden"
      >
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
      </header>

      <main className="mx-auto max-w-4xl px-6 pb-24">
        {/* ============ IDENTIDAD ============ */}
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
              priority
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
          <h1 className="sr-only">{perfil.nombre}</h1>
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
          <div className="mt-4 flex items-center gap-2.5">
            <p></p>
            <span className={`text-[13px] font-medium ${acento}`}>
        
            </span>
          </div>
        </div>

        <p
          className={`mt-10 max-w-[65ch] text-base leading-relaxed text-pretty md:text-lg ${cuerpo}`}
        >
          {perfil.resumen}
        </p>

        {/* ============ 01 · TRAYECTORIA ============ */}
        <section id="trayectoria" className="mt-24 scroll-mt-24">
          <EncabezadoSeccion
            numero="01"
            titulo="Trayectoria"
            acento={acento}
            suave={suave}
            regla={regla}
          />
          <div className="space-y-7">
            {trayectoria.map((hito) => (
              <div
                key={hito.titulo}
                className="grid gap-x-8 gap-y-3 sm:grid-cols-[9.5rem_1fr]"
              >
                <div className="flex flex-col items-start gap-3 sm:items-center">
                  {hito.logo && (
                    <Image
                      src={hito.logo}
                      alt={`Escudo de ${hito.lugar}`}
                      width={173}
                      height={160}
                      className="h-16 w-auto sm:h-20"
                    />
                  )}
                  <span className={`font-mono text-sm ${suave}`}>
                    {hito.periodo}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <p className="font-display text-xl font-medium tracking-tight">
                    {hito.titulo}
                  </p>
                  <p className={`text-sm ${suave}`}>{hito.lugar}</p>
                  <p className={`text-[15px] leading-relaxed text-pretty ${cuerpo}`}>
                    {hito.detalle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============ 02 · EXPERIENCIA Y LIDERAZGO ============ */}
        <section id="experiencia" className="mt-24 scroll-mt-24">
          <EncabezadoSeccion
            numero="02"
            titulo="Experiencia y liderazgo"
            acento={acento}
            suave={suave}
            regla={regla}
          />
          <div className="space-y-10">
            {experiencia.map((puesto) => (
              <div key={puesto.rol} className="space-y-6">
                {puesto.imagen && (
                  <div
                    className={`relative h-56 overflow-hidden rounded-xl border sm:h-80 ${borde}`}
                  >
                    <Image
                      src={puesto.imagen}
                      alt={puesto.rol}
                      fill
                      sizes="(min-width: 896px) 848px, 100vw"
                      className="object-cover object-[center_44%]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d]/85 via-[#0b0b0d]/10 to-transparent" />
                    <div className="absolute inset-x-5 bottom-5 flex flex-col items-start gap-2 sm:flex-row-reverse sm:items-end sm:justify-between sm:gap-6">
                      
                      <p className="font-mono text-xs text-white/65">{puesto.pieDeFoto}</p>
                    </div>
                  </div>
                )}
                <div className="grid gap-6 sm:grid-cols-2 sm:gap-10">
                  <div className="space-y-2">
                    <p className="font-display text-2xl font-medium leading-tight tracking-tight md:text-3xl">
                      {puesto.rol}
                    </p>
                    <p className={`text-sm ${suave}`}>{puesto.lugar}</p>
                  </div>
                  <p className={`text-base leading-relaxed text-pretty ${cuerpo}`}>
                    {puesto.detalle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============ 03 · PROYECTOS ============ */}
        <section id="proyectos" className="mt-24 scroll-mt-24">
          <EncabezadoSeccion
            numero="03"
            titulo="Proyectos"
            acento={acento}
            suave={suave}
            regla={regla}
          />
          <div className="space-y-12">
            {proyectos.map((proyecto) => (
              <article
                key={proyecto.nombre}
                className="group grid gap-5 md:grid-cols-[17rem_1fr]"
              >
                <div
                  className={`relative aspect-video overflow-hidden rounded-xl border ${borde}`}
                >
                  {proyecto.imagen ? (
                    <Image
                      src={proyecto.imagen}
                      alt={`Captura de ${proyecto.nombre}`}
                      fill
                      sizes="(min-width: 768px) 17rem, 100vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full flex-col items-center justify-center gap-2 transition-transform duration-500 group-hover:scale-[1.04]"
                      style={rayas}
                    >
                      <span className="font-display text-4xl text-emerald-400/60">
                        {proyecto.nombre.charAt(0)}
                      </span>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-widest ${suave}`}
                      >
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
                    <span className={`font-mono text-sm ${suave}`}>
                      {proyecto.anio}
                    </span>
                  </div>
                  {proyecto.logro && (
                    <p className={`mt-1 text-sm font-medium ${acento}`}>
                      {proyecto.logro}
                    </p>
                  )}
                  <p className={`mt-3 text-base leading-relaxed text-pretty ${cuerpo}`}>
                    {proyecto.descripcion}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
                    <p className={`font-mono text-xs ${suave}`}>
                      {proyecto.etiquetas.join(" · ")}
                    </p>
                    {proyecto.enlace ? (
                      <a
                        href={proyecto.enlace}
                        target="_blank"
                        rel="noreferrer"
                        className={`font-mono text-xs underline-offset-4 hover:underline ${acento}`}
                      >
                        Ver el repositorio
                      </a>
                    ) : (
                      <span className={`font-mono text-xs ${acento}`}>
                    
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ============ 04 · LOGROS Y HACKATHONES ============ */}
        <section id="logros" className="mt-24 scroll-mt-24">
          <EncabezadoSeccion
            numero="04"
            titulo="Logros y hackathones"
            acento={acento}
            suave={suave}
            regla={regla}
          />
          <div>
            {logros.map((logro) => (
              <div
                key={logro.evento}
                className={`grid items-center gap-x-7 gap-y-4 border-b py-7 sm:grid-cols-[6rem_1fr_15rem] ${borde}`}
              >
                <p
                  className={`font-display text-5xl font-semibold leading-none tracking-tighter ${acento}`}
                >
                  {logro.posicion}
                </p>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <p className="font-display text-2xl font-medium tracking-tight">
                      {logro.evento}
                    </p>
                    <p className={`font-mono text-[13px] ${suave}`}>
                      {logro.sede}
                    </p>
                  </div>
                  <p className={`text-[15px] leading-relaxed text-pretty ${cuerpo}`}>
                    {logro.detalle}
                  </p>
                </div>
                {logro.imagen && (
                  <div
                    className={`relative h-48 overflow-hidden rounded-xl border sm:h-[150px] ${borde}`}
                  >
                    <Image
                      src={logro.imagen}
                      alt={`Premiación de ${logro.evento}`}
                      fill
                      sizes="(min-width: 640px) 15rem, 100vw"
                      className="object-cover object-[center_38%]"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ============ PIE DE PÁGINA ============ */}
        <footer
          className={`mt-24 flex flex-wrap items-center justify-between gap-4 border-t pt-8 font-mono ${borde}`}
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
          </div>
          <p className={`text-xs ${suave}`}>© 2026 · Hecho con Next.js</p>
        </footer>
      </main>
    </div>
  );
}
