import type { Categoria, OpcionPlanos, Plazo, TipoObra } from "./claves";

/**
 * Textos en español (segundo idioma, en /es). TODO EL CONTENIDO ES FICTICIO (datos de ejemplo):
 * el cliente debe confirmar o sustituir nombre, zona, horario, servicios, proyectos y respuestas.
 * Cualquier cambio de contenido se hace aquí y en en.ts, para que ambos idiomas digan lo mismo.
 */
export const es = {
  htmlLang: "es-EC",
  ogLocale: "es_EC",

  marca: {
    /** Nombre provisional. Sustituir por el nombre comercial que apruebe el cliente (en ambos idiomas). */
    nombre: "Constructora Ejemplo",
    monograma: "CE",
    eslogan: "Construimos y remodelamos espacios para vivir y trabajar mejor.",
    zona: "Cuenca y alrededores (zona por confirmar)",
    horario: "Lunes a viernes, 08:00–17:00 (por confirmar)",
    irAlInicio: (nombre: string) => `${nombre}, ir al inicio`,
  },

  meta: {
    titulo: (nombre: string) => `${nombre} — Construcción y remodelación`,
    descripcion: (eslogan: string) => `${eslogan} Cotiza tu obra por WhatsApp.`,
  },

  selectorIdioma: {
    grupo: "Idioma",
    /** Texto del enlace que lleva al otro idioma. */
    otro: "English",
    aria: "View this site in English",
  },

  saltar: "Saltar al contenido",
  aviso: {
    antes: "Prototipo de",
    despues: "· Nombre, proyectos e imágenes son ejemplos ilustrativos, no obras reales.",
  },

  nav: {
    proyectos: "Proyectos",
    servicios: "Servicios",
    proceso: "Cómo trabajamos",
    preguntas: "Preguntas",
    principal: "Principal",
    pie: "Pie de página",
  },

  cta: {
    /** Botón del encabezado: corto en móvil, largo desde tablet. */
    cotizarCorto: "Cotizar",
    cotizarCompleto: "Cotizar mi obra",
    verProyectos: "Ver proyectos",
    whatsapp: "WhatsApp",
    escribirWhatsApp: "Escribir por WhatsApp",
    escribenos: "Escríbenos por WhatsApp",
  },

  saludoWhatsApp: (nombre: string) => `Hola, ${nombre}. Quisiera información sobre una obra.`,

  hero: {
    eyebrow: "Construcción · Remodelación · Acabados",
    tituloAntes: "Tu próxima obra,",
    tituloResalte: "bien hecha",
    tituloDespues: "y a tiempo.",
    tarjetaTitulo: "¿Qué tienes en mente?",
    tarjetaTexto: "Elige el tipo de obra y arma tu solicitud por WhatsApp en un minuto.",
    sinCompromiso: "Sin compromiso · Tú revisas el mensaje antes de enviarlo",
  },

  formaDeTrabajo: "Forma de trabajo",
  /** Forma de trabajo propuesta. El cliente debe confirmar cada punto antes de publicar (no son garantías). */
  compromisos: [
    { titulo: "Visita técnica previa", texto: "Vemos el lugar antes de cotizar." },
    { titulo: "Cotización por escrito", texto: "Alcance, tiempos y valores claros." },
    { titulo: "Avance por WhatsApp", texto: "Fotos y novedades de la obra." },
    { titulo: "Un responsable de obra", texto: "Una sola persona te atiende." },
  ],

  seccionProyectos: {
    eyebrow: "Portafolio",
    titulo: "Obras que hablan por nosotros",
    intro: "Una muestra del tipo de trabajos que realizamos. Toca una obra para ver el detalle.",
  },

  servicios: {
    eyebrow: "Servicios",
    titulo: "Lo que podemos construir contigo",
    intro: "Desde una remodelación puntual hasta una casa completa, con un mismo equipo de principio a fin.",
    lista: {
      vivienda: { titulo: "Construcción de viviendas", texto: "Casas de una o dos plantas, desde los cimientos hasta los acabados." },
      remodelacion: { titulo: "Remodelaciones", texto: "Cocinas, baños, dormitorios y áreas sociales que se renuevan sin empezar de cero." },
      ampliacion: { titulo: "Ampliaciones", texto: "Segundos pisos, habitaciones adicionales y terrazas que suman espacio útil." },
      acabados: { titulo: "Acabados", texto: "Pisos, cielos rasos, pintura, revestimientos y detalles finales." },
      local: { titulo: "Locales comerciales", texto: "Adecuación de oficinas y locales para que tu negocio abra a tiempo." },
      fachada: { titulo: "Fachadas y cubiertas", texto: "Arreglo de fachadas, techos e impermeabilización." },
    },
  },

  proceso: {
    eyebrow: "Cómo trabajamos",
    titulo: "De la idea a la entrega, paso a paso",
    paso: (n: number) => `Paso ${n}: `,
    pasos: [
      { titulo: "Cuéntanos tu idea", texto: "Llena el formulario o escríbenos por WhatsApp." },
      { titulo: "Visita y evaluación", texto: "Revisamos el lugar, las medidas y lo que necesitas." },
      { titulo: "Propuesta y cotización", texto: "Recibes alcance, tiempos y presupuesto por escrito." },
      { titulo: "Ejecución con seguimiento", texto: "Te mantenemos al tanto del avance de la obra." },
      { titulo: "Entrega", texto: "Revisamos juntos el trabajo terminado." },
    ],
  },

  preguntas: {
    eyebrow: "Preguntas frecuentes",
    titulo: "Antes de empezar tu obra",
    intro: "Respuestas de ejemplo: el negocio las confirmará antes de publicar.",
    /** Respuestas de ejemplo: el negocio debe revisarlas y ajustarlas antes de publicar. */
    lista: [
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
    ],
  },

  cotizar: {
    eyebrow: "Cotiza tu obra",
    titulo: "Cuéntanos qué necesitas",
    intro: "Con estos datos preparamos una primera idea de alcance y presupuesto, y te respondemos por WhatsApp. El precio final se confirma después de la visita.",
    puntos: ["Sin compromiso", "Tú revisas el mensaje antes de enviarlo"],
  },

  pie: {
    sitio: "Sitio",
    contacto: "Contacto",
    derechos: (anio: number, nombre: string) => `© ${anio} ${nombre} (nombre de ejemplo). Fotos ilustrativas de Unsplash.`,
    desarrollado: "Sitio desarrollado por EGORA Technologies.",
  },

  etiquetaEjemplo: "Ejemplo ilustrativo",
  aclaracionFoto: "foto ilustrativa de banco de imágenes",

  fotos: {
    hero: "Vivienda de dos plantas en obra gris al atardecer",
    servicios: "Estructura de hormigón armado en construcción",
  },

  categorias: {
    construccion: "Construcción",
    remodelacion: "Remodelación",
    comercial: "Comercial",
  } satisfies Record<Categoria, string>,

  filtros: { todos: "Todos", aria: "Filtrar proyectos por tipo" },

  tarjetaProyecto: {
    verDetalle: (titulo: string) => `Ver detalle y fotos: ${titulo}`,
    fotos: (n: number) => `${n} fotos`,
    ubicacion: "Ubicación",
    duracion: "Duración",
    cerrar: "Cerrar",
    algoParecido: "Quiero algo parecido",
  },

  /** Textos de cada proyecto, por id. `fotos` va en el mismo orden que portada + galería en sitio.ts. */
  proyectos: {
    "cocina-isla": {
      titulo: "Cocina con isla",
      resumen: "Cocina abierta con isla, mesones nuevos e iluminación bajo los muebles altos.",
      sector: "Sector por confirmar",
      duracion: "5 semanas",
      fotos: ["Cocina moderna con isla central y muebles altos", "Detalle de mesón de mármol y grifería"],
    },
    "vivienda-obra-gris": {
      titulo: "Vivienda en obra gris",
      resumen: "Casa familiar de dos plantas: estructura, mampostería y cubierta listas para acabados.",
      sector: "Sector por confirmar",
      duracion: "6 meses",
      fotos: ["Vivienda de dos plantas en obra gris al atardecer", "Albañil trabajando en la mampostería de una vivienda"],
    },
    "bano-principal": {
      titulo: "Baño principal",
      resumen: "Ducha a ras de piso, porcelanato de gran formato y mueble flotante.",
      sector: "Sector por confirmar",
      duracion: "3 semanas",
      fotos: [
        "Baño con ducha de vidrio y revestimiento de piedra",
        "Baño con doble lavabo flotante e iluminación indirecta",
        "Ducha revestida en piedra con grifería negra",
        "Banco de ducha con iluminación empotrada",
      ],
    },
    cafeteria: {
      titulo: "Adecuación de cafetería",
      resumen: "Barra de atención, iluminación cálida y distribución para clientes y bodega.",
      sector: "Sector por confirmar",
      duracion: "6 semanas",
      fotos: [
        "Interior de cafetería con barra y mesas",
        "Salón de cafetería con ventanales y techos altos",
        "Zona de mesas de una cafetería con mural de colores",
      ],
    },
    "estructura-hormigon": {
      titulo: "Estructura de hormigón armado",
      resumen: "Columnas, vigas y losas para un edificio de vivienda de varios pisos.",
      sector: "Sector por confirmar",
      duracion: "4 meses",
      fotos: ["Estructura de hormigón armado en construcción", "Obreros fundiendo hormigón en obra"],
    },
    dormitorio: {
      titulo: "Rehabilitación de dormitorio",
      resumen: "Obra en proceso: nuevo enlucido, instalaciones eléctricas y preparación para pintura.",
      sector: "Sector por confirmar",
      duracion: "4 semanas",
      fotos: [
        "Dormitorio en remodelación con paredes recién enlucidas",
        "Pasillo en remodelación con paredes abiertas",
        "Ambiente en obra con perfilería metálica para tabiques",
        "Planchas de yeso cartón listas para instalar",
      ],
    },
  } as Record<string, { titulo: string; resumen: string; sector: string; duracion: string; fotos: string[] }>,

  galeria: {
    aria: (titulo: string) => `Fotos de ${titulo}`,
    foto: (i: number, n: number) => `Foto ${i} de ${n}`,
    miniaturas: "Miniaturas",
    verFoto: (i: number, leyenda: string) => `Ver foto ${i}: ${leyenda}`,
    anterior: "Foto anterior",
    siguiente: "Foto siguiente",
  },

  menu: { abrir: "Abrir menú", cerrar: "Cerrar menú" },

  tiposDeObra: {
    nueva: "Construcción nueva",
    remodelacion: "Remodelación",
    ampliacion: "Ampliación",
    acabados: "Acabados",
    local: "Local u oficina",
    fachada: "Fachada o cubierta",
    otro: "Otro",
  } satisfies Record<TipoObra, string>,

  plazos: {
    pronto: "Lo antes posible",
    "1-2-meses": "En 1 a 2 meses",
    "3-6-meses": "En 3 a 6 meses",
    averiguando: "Todavía estoy averiguando",
  } satisfies Record<Plazo, string>,

  planos: {
    si: "Sí, tengo planos",
    no: "No tengo planos",
    "no-seguro": "No estoy seguro",
  } satisfies Record<OpcionPlanos, string>,

  formulario: {
    nombre: "Tu nombre",
    nombreEjemplo: "Ej.: María Pérez",
    tipoObra: "Tipo de obra",
    eligeOpcion: "Elige una opción",
    sector: "Sector o ciudad",
    sectorEjemplo: "Ej.: El Vergel, Cuenca",
    descripcion: "¿Qué necesitas?",
    descripcionEjemplo: "Ej.: Quiero remodelar la cocina de mi casa, unos 12 m², cambiar mesones y piso.",
    plazo: "¿Para cuándo?",
    eligePlazo: "Elige un plazo",
    planos: "¿Tienes planos?",
    opcional: "(opcional)",
    prefieroNoDecir: "Prefiero no decir",
    preparar: "Preparar mensaje",
    privacidad: "Este formulario no guarda ni envía tus datos. Solo arma un mensaje que tú revisas y decides enviar por WhatsApp.",
    revisa: "Revisa tu mensaje",
    revisaTexto: "Así llegará a WhatsApp. Podrás cambiarlo allí antes de enviarlo; nada se envía automáticamente.",
    demoTitulo: "Demo:",
    demoTexto: "el número de WhatsApp del negocio aún no está configurado; WhatsApp te pedirá elegir a quién enviarlo.",
    abrirWhatsApp: "Abrir en WhatsApp",
    editar: "Editar datos",
    copiar: "Copiar",
    copiado: "Copiado",
    copiadoAviso: "Mensaje copiado al portapapeles",
  },

  errores: {
    nombre: "Escribe tu nombre.",
    maximo: (n: number) => `Máximo ${n} caracteres.`,
    tipoObra: "Elige el tipo de obra.",
    sector: "Indica el sector o la ciudad de la obra.",
    descripcionCorta: (n: number) => `Cuéntanos un poco más (mínimo ${n} caracteres).`,
    plazo: "Elige un plazo aproximado.",
  },

  mensaje: {
    saludo: (negocio: string) => `Hola, ${negocio}. Quiero solicitar una cotización.`,
    nombre: "Nombre",
    tipoObra: "Tipo de obra",
    sector: "Sector",
    plazo: "Plazo",
    planos: "Planos",
    necesito: "Lo que necesito:",
  },
};

export type Diccionario = typeof es;
