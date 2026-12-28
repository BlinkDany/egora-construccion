/**
 * DATOS DEL SITIO QUE NO DEPENDEN DEL IDIOMA — TODO ES FICTICIO (datos de ejemplo).
 *
 * Aquí van el número de WhatsApp, las fotos y la estructura del portafolio. Los textos (nombre, eslogan,
 * zona, servicios, proyectos, preguntas…) están en src/i18n/en.ts (inglés, idioma principal) y
 * src/i18n/es.ts (español). Ningún proyecto de esta lista es una obra real del negocio.
 * No publicar el sitio hasta reemplazar los datos (ver README → «Antes de publicar»).
 */
import { textos, type Categoria, type Icono, type Idioma } from "@/i18n";

/** Foto ilustrativa de banco de imágenes (ver public/obras/CREDITOS.md). No es una obra del negocio. */
export type Imagen = { src: string; ancho: number; alto: number; alt: string; leyenda: string };

export type Proyecto = {
  id: string;
  titulo: string;
  categoria: Categoria;
  /** Foto de portada (también es la primera de la galería). */
  imagen: Imagen;
  /** Fotos adicionales que se ven en el detalle del proyecto. */
  galeria: Imagen[];
  resumen: string;
  sector: string;
  duracion: string;
};

export const sitio = {
  /**
   * Número de WhatsApp del negocio en formato internacional sin «+» ni espacios (p. ej. 5939XXXXXXXX).
   * Mientras sea null, el botón abre WhatsApp con el mensaje listo y la persona elige el contacto.
   */
  numeroWhatsApp: null as string | null,
} as const;

export const iconosServicios: Icono[] = ["vivienda", "remodelacion", "ampliacion", "acabados", "local", "fachada"];

type Archivo = { archivo: string; ancho: number; alto: number };
const f = (archivo: string, ancho: number, alto: number): Archivo => ({ archivo, ancho, alto });

const portadas = {
  hero: f("vivienda-obra", 1400, 1750),
  servicios: f("estructura", 1400, 933),
};

/** Portafolio: id, categoría y fotos (portada primero). Los textos de cada id están en los diccionarios. */
const portafolio: { id: string; categoria: Categoria; fotos: Archivo[] }[] = [
  { id: "cocina-isla", categoria: "remodelacion", fotos: [f("cocina-isla", 1400, 933), f("cocina-detalle", 965, 1400)] },
  { id: "vivienda-obra-gris", categoria: "construccion", fotos: [portadas.hero, f("vivienda-mamposteria", 1258, 1400)] },
  {
    id: "bano-principal",
    categoria: "remodelacion",
    fotos: [f("bano-principal", 1400, 933), f("bano-lavabos", 1400, 933), f("bano-ducha", 1400, 933), f("bano-banco", 933, 1400)],
  },
  { id: "cafeteria", categoria: "comercial", fotos: [f("local", 1400, 1050), f("cafeteria-salon", 1050, 1400), f("cafeteria-mesas", 1050, 1400)] },
  { id: "estructura-hormigon", categoria: "construccion", fotos: [portadas.servicios, f("estructura-fundicion", 1400, 933)] },
  {
    id: "dormitorio",
    categoria: "remodelacion",
    fotos: [f("remodelacion", 1400, 1867), f("dormitorio-pasillo", 1049, 1400), f("dormitorio-perfileria", 1400, 1050), f("dormitorio-materiales", 1180, 1400)],
  },
];

function imagen(a: Archivo, leyenda: string, idioma: Idioma): Imagen {
  return { src: `/obras/${a.archivo}.webp`, ancho: a.ancho, alto: a.alto, leyenda, alt: `${leyenda} (${textos(idioma).aclaracionFoto})` };
}

/** Fotos de portada del sitio, con el texto alternativo en el idioma pedido. */
export function fotos(idioma: Idioma) {
  const t = textos(idioma).fotos;
  return { hero: imagen(portadas.hero, t.hero, idioma), servicios: imagen(portadas.servicios, t.servicios, idioma) };
}

/** Proyectos del portafolio con sus textos en el idioma pedido. */
export function proyectos(idioma: Idioma): Proyecto[] {
  const t = textos(idioma).proyectos;
  return portafolio.map(({ id, categoria, fotos: archivos }) => {
    const p = t[id];
    const [portada, ...resto] = archivos.map((a, i) => imagen(a, p.fotos[i] ?? p.titulo, idioma));
    return { id, categoria, titulo: p.titulo, resumen: p.resumen, sector: p.sector, duracion: p.duracion, imagen: portada, galeria: resto };
  });
}
