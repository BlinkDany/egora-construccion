import type { Diccionario } from "./es";

/**
 * Textos en inglés (idioma principal, en la raíz del sitio). TODO EL CONTENIDO ES FICTICIO (datos de
 * ejemplo), igual que en es.ts. Cualquier cambio de contenido se hace aquí y en es.ts.
 */
export const en: Diccionario = {
  htmlLang: "en",
  ogLocale: "en_US",

  marca: {
    /** Placeholder name. Replace with the client's approved business name (in both languages). */
    nombre: "Sample Builders",
    monograma: "SB",
    eslogan: "We build and remodel spaces for better living and working.",
    zona: "Cuenca and surrounding areas (service area to be confirmed)",
    horario: "Monday to Friday, 8:00 AM–5:00 PM (to be confirmed)",
    irAlInicio: (nombre) => `${nombre}, back to top`,
  },

  meta: {
    titulo: (nombre) => `${nombre} — Construction and remodeling`,
    descripcion: (eslogan) => `${eslogan} Get a quote for your project on WhatsApp.`,
  },

  selectorIdioma: {
    grupo: "Language",
    otro: "Español",
    aria: "Ver este sitio en español",
  },

  saltar: "Skip to content",
  aviso: {
    antes: "Prototype by",
    despues: "· The name, projects and images are illustrative examples, not real jobs.",
  },

  nav: {
    proyectos: "Projects",
    servicios: "Services",
    proceso: "How we work",
    preguntas: "FAQ",
    principal: "Main",
    pie: "Footer",
  },

  cta: {
    cotizarCorto: "Quote",
    cotizarCompleto: "Get a quote",
    verProyectos: "See projects",
    whatsapp: "WhatsApp",
    escribirWhatsApp: "Message us on WhatsApp",
    escribenos: "Message us on WhatsApp",
  },

  saludoWhatsApp: (nombre) => `Hi, ${nombre}. I'd like some information about a project.`,

  hero: {
    eyebrow: "Construction · Remodeling · Finishes",
    tituloAntes: "Your next project,",
    tituloResalte: "built right",
    tituloDespues: "and on time.",
    tarjetaTitulo: "What do you have in mind?",
    tarjetaTexto: "Pick the type of project and put together your WhatsApp request in a minute.",
    sinCompromiso: "No obligation · You review the message before sending it",
  },

  formaDeTrabajo: "How we work",
  compromisos: [
    { titulo: "Site visit first", texto: "We see the place before we quote." },
    { titulo: "Written quote", texto: "Clear scope, timeline and prices." },
    { titulo: "Updates on WhatsApp", texto: "Photos and news from the site." },
    { titulo: "One project lead", texto: "One person is your contact." },
  ],

  seccionProyectos: {
    eyebrow: "Portfolio",
    titulo: "Work that speaks for us",
    intro: "A sample of the kind of work we do. Tap a project to see the details.",
  },

  servicios: {
    eyebrow: "Services",
    titulo: "What we can build with you",
    intro: "From a single remodel to a whole house, with the same team from start to finish.",
    lista: {
      vivienda: { titulo: "Home construction", texto: "One- and two-story homes, from the foundation to the finishes." },
      remodelacion: { titulo: "Remodeling", texto: "Kitchens, bathrooms, bedrooms and living areas renewed without starting from scratch." },
      ampliacion: { titulo: "Additions", texto: "Second stories, extra rooms and terraces that add usable space." },
      acabados: { titulo: "Finishes", texto: "Flooring, ceilings, paint, wall coverings and final details." },
      local: { titulo: "Commercial spaces", texto: "Office and storefront build-outs so your business opens on time." },
      fachada: { titulo: "Facades and roofing", texto: "Facade repairs, roofs and waterproofing." },
    },
  },

  proceso: {
    eyebrow: "How we work",
    titulo: "From idea to handover, step by step",
    paso: (n) => `Step ${n}: `,
    pasos: [
      { titulo: "Tell us your idea", texto: "Fill out the form or message us on WhatsApp." },
      { titulo: "Visit and assessment", texto: "We check the site, the measurements and what you need." },
      { titulo: "Proposal and quote", texto: "You get the scope, timeline and budget in writing." },
      { titulo: "Build with updates", texto: "We keep you posted on how the work is going." },
      { titulo: "Handover", texto: "We walk through the finished work together." },
    ],
  },

  preguntas: {
    eyebrow: "Frequently asked questions",
    titulo: "Before you start your project",
    intro: "Sample answers: the business will confirm them before the site goes live.",
    lista: [
      {
        pregunta: "Do you charge for the quote visit?",
        respuesta: "Example: the first visit within our service area is free. Outside the area, we agree on it before going.",
      },
      {
        pregunta: "Do I need plans?",
        respuesta: "Not for small remodels. For new construction or additions, we guide you on the plans and permits the city requires.",
      },
      {
        pregunta: "How is the budget calculated?",
        respuesta: "Based on the measurements, materials and labor we define during the visit. You get the breakdown in writing before we start.",
      },
      {
        pregunta: "Who buys the materials?",
        respuesta: "They can be included in the quote, or you can buy them yourself with our list. We decide together when you approve the proposal.",
      },
      {
        pregunta: "How long does a remodel take?",
        respuesta: "It depends on the scope. As a guide, a bathroom can take a few weeks and a house several months; the exact timeline is in the proposal.",
      },
    ],
  },

  cotizar: {
    eyebrow: "Get a quote",
    titulo: "Tell us what you need",
    intro: "With these details we put together a first idea of scope and budget, and reply on WhatsApp. The final price is confirmed after the site visit.",
    puntos: ["No obligation", "You review the message before sending it"],
  },

  pie: {
    sitio: "Site",
    contacto: "Contact",
    derechos: (anio, nombre) => `© ${anio} ${nombre} (sample name). Illustrative photos from Unsplash.`,
    desarrollado: "Website by EGORA Technologies.",
  },

  etiquetaEjemplo: "Illustrative example",
  aclaracionFoto: "illustrative stock photo",

  fotos: {
    hero: "Two-story house with its concrete shell done, at sunset",
    servicios: "Reinforced concrete structure under construction",
  },

  categorias: {
    construccion: "Construction",
    remodelacion: "Remodeling",
    comercial: "Commercial",
  },

  filtros: { todos: "All", aria: "Filter projects by type" },

  tarjetaProyecto: {
    verDetalle: (titulo) => `See details and photos: ${titulo}`,
    fotos: (n) => `${n} photos`,
    ubicacion: "Location",
    duracion: "Duration",
    cerrar: "Close",
    algoParecido: "I want something similar",
  },

  proyectos: {
    "cocina-isla": {
      titulo: "Kitchen with island",
      resumen: "Open kitchen with an island, new countertops and under-cabinet lighting.",
      sector: "Neighborhood to be confirmed",
      duracion: "5 weeks",
      fotos: ["Modern kitchen with a central island and tall cabinets", "Close-up of a marble countertop and faucet"],
    },
    "vivienda-obra-gris": {
      titulo: "House shell construction",
      resumen: "Two-story family home: structure, masonry and roof ready for finishes.",
      sector: "Neighborhood to be confirmed",
      duracion: "6 months",
      fotos: ["Two-story house with its concrete shell done, at sunset", "Mason working on the walls of a house"],
    },
    "bano-principal": {
      titulo: "Main bathroom",
      resumen: "Curbless shower, large-format porcelain tile and a floating vanity.",
      sector: "Neighborhood to be confirmed",
      duracion: "3 weeks",
      fotos: [
        "Bathroom with a glass shower and stone wall cladding",
        "Bathroom with a floating double vanity and indirect lighting",
        "Stone-clad shower with black fixtures",
        "Shower bench with recessed lighting",
      ],
    },
    cafeteria: {
      titulo: "Coffee shop build-out",
      resumen: "Service counter, warm lighting and a layout for customers and storage.",
      sector: "Neighborhood to be confirmed",
      duracion: "6 weeks",
      fotos: [
        "Coffee shop interior with a counter and tables",
        "Coffee shop dining room with large windows and high ceilings",
        "Coffee shop seating area with a colorful mural",
      ],
    },
    "estructura-hormigon": {
      titulo: "Reinforced concrete structure",
      resumen: "Columns, beams and slabs for a multi-story residential building.",
      sector: "Neighborhood to be confirmed",
      duracion: "4 months",
      fotos: ["Reinforced concrete structure under construction", "Workers pouring concrete on site"],
    },
    dormitorio: {
      titulo: "Bedroom renovation",
      resumen: "Work in progress: new plaster, electrical wiring and prep for paint.",
      sector: "Neighborhood to be confirmed",
      duracion: "4 weeks",
      fotos: [
        "Bedroom being remodeled with freshly plastered walls",
        "Hallway being remodeled with open walls",
        "Room under construction with metal studs for new walls",
        "Drywall sheets ready to install",
      ],
    },
  },

  galeria: {
    aria: (titulo) => `Photos of ${titulo}`,
    foto: (i, n) => `Photo ${i} of ${n}`,
    miniaturas: "Thumbnails",
    verFoto: (i, leyenda) => `See photo ${i}: ${leyenda}`,
    anterior: "Previous photo",
    siguiente: "Next photo",
  },

  menu: { abrir: "Open menu", cerrar: "Close menu" },

  tiposDeObra: {
    nueva: "New construction",
    remodelacion: "Remodeling",
    ampliacion: "Addition",
    acabados: "Finishes",
    local: "Store or office",
    fachada: "Facade or roof",
    otro: "Other",
  },

  plazos: {
    pronto: "As soon as possible",
    "1-2-meses": "In 1 to 2 months",
    "3-6-meses": "In 3 to 6 months",
    averiguando: "I'm still looking into it",
  },

  planos: {
    si: "Yes, I have plans",
    no: "I don't have plans",
    "no-seguro": "I'm not sure",
  },

  formulario: {
    nombre: "Your name",
    nombreEjemplo: "E.g. Maria Perez",
    tipoObra: "Type of project",
    eligeOpcion: "Choose an option",
    sector: "Neighborhood or city",
    sectorEjemplo: "E.g. El Vergel, Cuenca",
    descripcion: "What do you need?",
    descripcionEjemplo: "E.g. I want to remodel my kitchen, about 12 m², with new countertops and flooring.",
    plazo: "When do you need it?",
    eligePlazo: "Choose a timeframe",
    planos: "Do you have plans?",
    opcional: "(optional)",
    prefieroNoDecir: "I'd rather not say",
    preparar: "Prepare message",
    privacidad: "This form doesn't store or send your information. It only builds a message that you review and choose to send on WhatsApp.",
    revisa: "Review your message",
    revisaTexto: "This is how it will appear in WhatsApp. You can change it there before sending; nothing is sent automatically.",
    demoTitulo: "Demo:",
    demoTexto: "the business's WhatsApp number isn't set up yet, so WhatsApp will ask you who to send it to.",
    abrirWhatsApp: "Open in WhatsApp",
    editar: "Edit details",
    copiar: "Copy",
    copiado: "Copied",
    copiadoAviso: "Message copied to clipboard",
  },

  errores: {
    nombre: "Please enter your name.",
    maximo: (n) => `${n} characters maximum.`,
    tipoObra: "Choose the type of project.",
    sector: "Enter the neighborhood or city of the project.",
    descripcionCorta: (n) => `Tell us a little more (at least ${n} characters).`,
    plazo: "Choose an approximate timeframe.",
  },

  mensaje: {
    saludo: (negocio) => `Hi, ${negocio}. I'd like to request a quote.`,
    nombre: "Name",
    tipoObra: "Type of project",
    sector: "Location",
    plazo: "Timeframe",
    planos: "Plans",
    necesito: "What I need:",
  },
};
