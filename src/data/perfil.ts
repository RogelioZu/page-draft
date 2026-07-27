// Todo el contenido del portafolio vive aquí: edita este archivo y la página
// se actualiza sola, sin tocar los componentes.

export const perfil = {
  nombre: "Angel Rogelio Zuriaga Reza",
  // Textos que rotan con el efecto gooey en la portada
  nombreAnimado: ["Rogelio Zuriaga", "Computer Engineer"],
  rol: "Ingeniería en Computación · Backend",
  disponibilidad: "Disponible para prácticas profesionales",
  resumen:
    "Hola, mi nombre es Angel Rogelio Zuriaga Reza. Soy un apasionado de la tecnología y la innovación, actualmente cursando la carrera de Ingeniería en Computación en la Universidad Autónoma del Estado de México (UAEMEX). Además, tengo el honor de desempeñarme como vicepresidente de la rama estudiantil del IEEE en mi universidad, un espacio donde busco impulsar el trabajo en equipo y el desarrollo tecnológico. He participado en diversos Hackathones donde trabajando en conjunto y orgullosamente representando a mi universidad he obtenido puestos destacados.",
  correo: "rogeliozuriaga992@gmail.com",
  telefono: "+52 729 358 1121",
  ubicacion: "Toluca, México",
  // Ruta de tu foto dentro de /public, p. ej. "/img/perfil.jpg"
  foto: "/img/roger.jpeg" as string | null,
};

export const enlaces = {
  github: "https://github.com/RogelioZu",
  linkedin: "https://www.linkedin.com/in/rogelio-zuriaga-reza-0484aa38b/",
};

export type Proyecto = {
  nombre: string;
  descripcion: string;
  etiquetas: string[];
  enlace: string | null;
  // Ruta de una captura dentro de /public, p. ej. "/img/semilla.png"
  imagen: string | null;
  anio: string;
  logro?: string;
};

export const proyectos: Proyecto[] = [
  {
    nombre: "Semilla",
    descripcion:
      "Plataforma educativa con IA para telesecundarias mexicanas sobre stack de Microsoft Azure. Retroalimentación por pregunta con Azure OpenAI (GPT-4o) que nombra la confusión del alumno e invita a reintentar sin penalizar el error, y seguridad a nivel de fila para datos sensibles (CURP, RFC) en cuatro roles de usuario.",
    etiquetas: ["TypeScript", "Azure", "GPT-4o"],
    enlace: null,
    imagen: null,
    anio: "2026",
    logro: "2.º lugar · U-Hacks, UPIITA-IPN",
  },
  {
    nombre: "Try-On",
    descripcion:
      "Marketplace de moda de segunda mano con descubrimiento impulsado por IA: búsqueda semántica multimodal, filtrado por relevancia y etiquetado automático de imágenes con la API de Google Gemini.",
    etiquetas: ["Next.js 15", "React 19", "Supabase", "Gemini"],
    enlace: null,
    imagen: null,
    anio: "2025",
    logro: "1.er lugar · Poli-Hacks, UPIITA-IPN",
  },
  {
    nombre: "Gestión Académica Universitaria",
    descripcion:
      "Sistema de control escolar con arquitectura MVC estricta en Java y JavaFX, capa de persistencia robusta sobre PostgreSQL aplicando POO avanzada (interfaces, abstracción) y trabajo en equipo coordinado con Git y GitHub.",
    etiquetas: ["Java", "JavaFX", "PostgreSQL"],
    enlace: null,
    imagen: null,
    anio: "2025",
    logro: "Facultad de Ingeniería · UAEMéx",
  },
];

export const habilidades: { grupo: string; elementos: string[] }[] = [
  {
    grupo: "Lenguajes",
    elementos: ["Java", "Python", "TypeScript", "JavaScript"],
  },
  {
    grupo: "Bases de datos",
    elementos: ["PostgreSQL"],
  },
  {
    grupo: "Herramientas",
    elementos: ["Linux", "Git y GitHub", "Claude Code", "Google Antigravity", "Gemini CLI"],
  },
  {
    grupo: "Idiomas",
    elementos: ["Español (nativo)", "Inglés (B1)"],
  },
];

export type Hito = {
  periodo: string;
  titulo: string;
  lugar: string;
  detalle: string;
};

export const trayectoria: Hito[] = [
  {
    periodo: "2023 — Presente",
    titulo: "Ingeniería en Computación",
    lugar: "Universidad Autónoma del Estado de México · Toluca",
    detalle:
      "Graduación esperada en 2028. Enfoque en desarrollo backend, programación orientada a objetos y patrones de diseño.",
  },
  {
    periodo: "2020 — 2023",
    titulo: "Técnico en Informática",
    lugar: "CBT No. 4 Toluca",
    detalle:
      "Formación técnica en informática: fundamentos de programación, redes y soporte.",
  },
];
