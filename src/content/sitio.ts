/**
 * CONTENIDO DEL SITIO — TODO ES FICTICIO (datos de ejemplo).
 *
 * Este archivo concentra todo lo que el cliente debe confirmar o sustituir: nombre, servicios, zona,
 * proyectos, fotos y número de WhatsApp. Ningún proyecto de esta lista es una obra real del negocio.
 * No publicar el sitio hasta reemplazar los datos (ver README → «Antes de publicar»).
 */

export type Proyecto = {
  id: string;
  titulo: string;
  categoria: "Construcción" | "Remodelación" | "Comercial";
  /** Foto de portada (también es la primera de la galería). */
  imagen: Imagen;
  /** Fotos adicionales que se ven en el detalle del proyecto. */
  galeria: Imagen[];
  resumen: string;
  sector: string;
  duracion: string;
};

/** Foto ilustrativa de banco de imágenes (ver public/obras/CREDITOS.md). No es una obra del negocio. */
export type Imagen = { src: string; ancho: number; alto: number; alt: string };

export type Icono = "vivienda" | "remodelacion" | "ampliacion" | "acabados" | "local" | "fachada";

export const sitio = {
  /** Nombre provisional. Sustituir por el nombre comercial que apruebe el cliente. */
  nombre: "Constructora Ejemplo",
  monograma: "CE",
  eslogan: "Construimos y remodelamos espacios para vivir y trabajar mejor.",
  zona: "Cuenca y alrededores (zona por confirmar)",
  /**
   * Número de WhatsApp del negocio en formato internacional sin «+» ni espacios (p. ej. 5939XXXXXXXX).
   * Mientras sea null, el botón abre WhatsApp con el mensaje listo y la persona elige el contacto.
   */
  numeroWhatsApp: null as string | null,
  horario: "Lunes a viernes, 08:00–17:00 (por confirmar)",
} as const;

export const servicios: { titulo: string; texto: string; icono: Icono }[] = [
  { titulo: "Construcción de viviendas", texto: "Casas de una o dos plantas, desde los cimientos hasta los acabados.", icono: "vivienda" },
  { titulo: "Remodelaciones", texto: "Cocinas, baños, dormitorios y áreas sociales que se renuevan sin empezar de cero.", icono: "remodelacion" },
  { titulo: "Ampliaciones", texto: "Segundos pisos, habitaciones adicionales y terrazas que suman espacio útil.", icono: "ampliacion" },
  { titulo: "Acabados", texto: "Pisos, cielos rasos, pintura, revestimientos y detalles finales.", icono: "acabados" },
  { titulo: "Locales comerciales", texto: "Adecuación de oficinas y locales para que tu negocio abra a tiempo.", icono: "local" },
  { titulo: "Fachadas y cubiertas", texto: "Arreglo de fachadas, techos e impermeabilización.", icono: "fachada" },
];

/** Forma de trabajo propuesta. El cliente debe confirmar cada punto antes de publicar (no son garantías). */
export const compromisos = [
  { titulo: "Visita técnica previa", texto: "Vemos el lugar antes de cotizar." },
  { titulo: "Cotización por escrito", texto: "Alcance, tiempos y valores claros." },
  { titulo: "Avance por WhatsApp", texto: "Fotos y novedades de la obra." },
  { titulo: "Un responsable de obra", texto: "Una sola persona te atiende." },
] as const;

const foto = (archivo: string, ancho: number, alto: number, alt: string): Imagen => ({
  src: `/obras/${archivo}.webp`,
  ancho,
  alto,
  alt: `${alt} (foto ilustrativa de banco de imágenes)`,
});

/** Fotos de portada del sitio. */
export const fotos = {
  hero: foto("vivienda-obra", 1400, 1750, "Vivienda de dos plantas en obra gris al atardecer"),
  servicios: foto("estructura", 1400, 933, "Estructura de hormigón armado en construcción"),
} as const;

export const proyectos: Proyecto[] = [
  {
    id: "cocina-isla",
    titulo: "Cocina con isla",
    categoria: "Remodelación",
    imagen: foto("cocina-isla", 1400, 933, "Cocina moderna con isla central y muebles altos"),
    galeria: [foto("cocina-detalle", 965, 1400, "Detalle de mesón de mármol y grifería")],
    resumen: "Cocina abierta con isla, mesones nuevos e iluminación bajo los muebles altos.",
    sector: "Sector por confirmar",
    duracion: "5 semanas",
  },
  {
    id: "vivienda-obra-gris",
    titulo: "Vivienda en obra gris",
    categoria: "Construcción",
    imagen: fotos.hero,
    galeria: [foto("vivienda-mamposteria", 1258, 1400, "Albañil trabajando en la mampostería de una vivienda")],
    resumen: "Casa familiar de dos plantas: estructura, mampostería y cubierta listas para acabados.",
    sector: "Sector por confirmar",
    duracion: "6 meses",
  },
  {
    id: "bano-principal",
    titulo: "Baño principal",
    categoria: "Remodelación",
    imagen: foto("bano-principal", 1400, 933, "Baño con ducha de vidrio y revestimiento de piedra"),
    galeria: [
      foto("bano-lavabos", 1400, 933, "Baño con doble lavabo flotante e iluminación indirecta"),
      foto("bano-ducha", 1400, 933, "Ducha revestida en piedra con grifería negra"),
      foto("bano-banco", 933, 1400, "Banco de ducha con iluminación empotrada"),
    ],
    resumen: "Ducha a ras de piso, porcelanato de gran formato y mueble flotante.",
    sector: "Sector por confirmar",
    duracion: "3 semanas",
  },
  {
    id: "cafeteria",
    titulo: "Adecuación de cafetería",
    categoria: "Comercial",
    imagen: foto("local", 1400, 1050, "Interior de cafetería con barra y mesas"),
    galeria: [
      foto("cafeteria-salon", 1050, 1400, "Salón de cafetería con ventanales y techos altos"),
      foto("cafeteria-mesas", 1050, 1400, "Zona de mesas de una cafetería con mural de colores"),
    ],
    resumen: "Barra de atención, iluminación cálida y distribución para clientes y bodega.",
    sector: "Sector por confirmar",
    duracion: "6 semanas",
  },
  {
    id: "estructura-hormigon",
    titulo: "Estructura de hormigón armado",
    categoria: "Construcción",
    imagen: fotos.servicios,
    galeria: [foto("estructura-fundicion", 1400, 933, "Obreros fundiendo hormigón en obra")],
    resumen: "Columnas, vigas y losas para un edificio de vivienda de varios pisos.",
    sector: "Sector por confirmar",
    duracion: "4 meses",
  },
  {
    id: "dormitorio",
    titulo: "Rehabilitación de dormitorio",
    categoria: "Remodelación",
    imagen: foto("remodelacion", 1400, 1867, "Dormitorio en remodelación con paredes recién enlucidas"),
    galeria: [
      foto("dormitorio-pasillo", 1049, 1400, "Pasillo en remodelación con paredes abiertas"),
      foto("dormitorio-perfileria", 1400, 1050, "Ambiente en obra con perfilería metálica para tabiques"),
      foto("dormitorio-materiales", 1180, 1400, "Planchas de yeso cartón listas para instalar"),
    ],
    resumen: "Obra en proceso: nuevo enlucido, instalaciones eléctricas y preparación para pintura.",
    sector: "Sector por confirmar",
    duracion: "4 semanas",
  },
];

export const pasos = [
  { titulo: "Cuéntanos tu idea", texto: "Llena el formulario o escríbenos por WhatsApp." },
  { titulo: "Visita y evaluación", texto: "Revisamos el lugar, las medidas y lo que necesitas." },
  { titulo: "Propuesta y cotización", texto: "Recibes alcance, tiempos y presupuesto por escrito." },
  { titulo: "Ejecución con seguimiento", texto: "Te mantenemos al tanto del avance de la obra." },
  { titulo: "Entrega", texto: "Revisamos juntos el trabajo terminado." },
] as const;

export const tiposDeObra = [
  "Construcción nueva",
  "Remodelación",
  "Ampliación",
  "Acabados",
  "Local u oficina",
  "Fachada o cubierta",
  "Otro",
] as const;

export const plazos = [
  "Lo antes posible",
  "En 1 a 2 meses",
  "En 3 a 6 meses",
  "Todavía estoy averiguando",
] as const;

export const opcionesPlanos = ["Sí, tengo planos", "No tengo planos", "No estoy seguro"] as const;

/** Respuestas de ejemplo: el negocio debe revisarlas y ajustarlas antes de publicar. */
export const preguntas = [
  {
    pregunta: "¿Cobran por la visita para cotizar?",
    respuesta: "Ejemplo: la primera visita dentro de la zona de trabajo no tiene costo. Fuera de la zona se acuerda antes de ir.",
  },
  {
    pregunta: "¿Necesito tener planos?",
    respuesta: "No es indispensable para remodelaciones pequeñas. Para construcción nueva o ampliaciones te orientamos sobre los planos y permisos que pide el municipio.",
  },
  {
    pregunta: "¿Cómo se calcula el presupuesto?",
    respuesta: "Según medidas, materiales y mano de obra que se definen en la visita. Recibes el detalle por escrito antes de empezar.",
  },
  {
    pregunta: "¿Quién compra los materiales?",
    respuesta: "Puede incluirse en la cotización o puedes comprarlos tú con nuestra lista. Lo decidimos juntos al aprobar la propuesta.",
  },
  {
    pregunta: "¿Cuánto demora una remodelación?",
    respuesta: "Depende del alcance. Como referencia, un baño puede tomar unas semanas y una casa varios meses; el plazo exacto va en la propuesta.",
  },
] as const;
