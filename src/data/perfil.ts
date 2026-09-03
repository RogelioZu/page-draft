// Todo el contenido del portafolio vive aquí: edita este archivo y la página
// se actualiza sola, sin tocar los componentes.

export const perfil = {
  nombre: "Angel Rogelio Zuriaga Reza",
  // Textos que rotan con el efecto gooey en la portada
  nombreAnimado: ["Rogelio Zuriaga", "Computer Engineer"],
  rol: "Ingeniería en Computación",
  resumen:
    "Estudiante de Ingeniería en Computación en la UAEMéx, enfocado en desarrollo backend: arquitectura orientada a objetos, bases de datos relacionales y sistemas pensados para el uso real. Me interesa el punto donde el software bien estructurado deja de ser un ejercicio y se vuelve una herramienta que alguien usa todos los días.",
  ubicacion: "Toluca, México",
  // Ruta de tu foto dentro de /public, p. ej. "/img/perfil.jpg"
  foto: "/img/roger.jpeg" as string | null,
};

export const enlaces = {
  github: "https://github.com/RogelioZu",
  linkedin: "https://www.linkedin.com/in/rogelio-zuriaga-reza-0484aa38b/",
};

// Anclas de la barra de navegación. El id debe existir como id de sección.
export const navegacion = [
  { id: "trayectoria", etiqueta: "Trayectoria" },
  { id: "experiencia", etiqueta: "Experiencia" },
  { id: "proyectos", etiqueta: "Proyectos" },
  { id: "logros", etiqueta: "Logros" },
];

export type Proyecto = {
  nombre: string;
  descripcion: string;
  etiquetas: string[];
  enlace: string | null;
  // Ruta de una captura dentro de /public, p. ej. "/img/proyectos/semilla.jpg"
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
    imagen: "/img/proyectos/semilla.jpg",
    anio: "2026",
    logro: "2.º lugar · U-Hacks, UPIITA-IPN",
  },
  {
    nombre: "Try-On",
    descripcion:
      "Marketplace de moda de segunda mano con descubrimiento impulsado por IA: búsqueda semántica multimodal, filtrado por relevancia y etiquetado automático de imágenes con la API de Google Gemini.",
    etiquetas: ["Next.js 15", "React 19", "Supabase", "Gemini"],
    enlace: null,
    imagen: "/img/proyectos/try-on.jpg",
    anio: "2025",
    logro: "1.er lugar · Poli-Hacks, UPIITA-IPN",
  },
];

export type Hito = {
  periodo: string;
  titulo: string;
  lugar: string;
  detalle: string;
  // Escudo de la institución, opcional
  logo?: string | null;
};

export const trayectoria: Hito[] = [
  {
    periodo: "2023 — Presente",
    titulo: "Ingeniería en Computación",
    lugar: "Universidad Autónoma del Estado de México · Toluca",
    detalle:
      "Graduación esperada en 2028. Enfoque en desarrollo backend, programación orientada a objetos y patrones de diseño.",
    logo: "/img/uaemex.png",
  },
  {
    periodo: "2020 — 2023",
    titulo: "Técnico en Informática",
    lugar: "CBT No. 4 Toluca",
    detalle:
      "Formación técnica en informática: fundamentos de programación, redes y soporte.",
    logo: null,
  },
];

export type Experiencia = {
  // Sustituye por el periodo real, p. ej. "2025 — Presente"
  periodo: string;
  rol: string;
  lugar: string;
  detalle: string;
  imagen: string | null;
  pieDeFoto: string;
};

export const experiencia: Experiencia[] = [
  {
    periodo: "[DESDE — HASTA]",
    rol: "Vicepresidente de la Rama Estudiantil IEEE",
    lugar: "Universidad Autónoma del Estado de México",
    detalle:
      "Un espacio para impulsar el trabajo en equipo y el desarrollo tecnológico dentro de la facultad, y para acercar a más estudiantes a la comunidad técnica que hay alrededor del IEEE.",
    imagen: "/img/ieee.jpg",
    pieDeFoto: "Encuentro con la rama estudiantil de UAM Lerma.",
  },
];

export type Logro = {
  posicion: string;
  evento: string;
  sede: string;
  detalle: string;
  imagen: string | null;
};

export const logros: Logro[] = [
  {
    posicion: "1.º",
    evento: "Poli-Hacks",
    sede: "UPIITA-IPN · 2025",
    detalle: "Primer lugar con Try-On, representando a la UAEMéx.",
    imagen: "/img/logros/poli-hacks.jpg",
  },
  {
    posicion: "2.º",
    evento: "U-Hacks",
    sede: "UPIITA-IPN · 2026",
    detalle: "Segundo lugar con Semilla, representando a la UAEMéx.",
    imagen: "/img/logros/u-hacks.jpg",
  },
];
