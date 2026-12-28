/**
 * Claves estables (no dependen del idioma). El formulario, los filtros y los atajos trabajan con estas
 * claves y cada diccionario les pone el texto que ve la persona.
 */
export const tiposDeObra = ["nueva", "remodelacion", "ampliacion", "acabados", "local", "fachada", "otro"] as const;
export type TipoObra = (typeof tiposDeObra)[number];

export const categorias = ["construccion", "remodelacion", "comercial"] as const;
export type Categoria = (typeof categorias)[number];

export const plazos = ["pronto", "1-2-meses", "3-6-meses", "averiguando"] as const;
export type Plazo = (typeof plazos)[number];

export const opcionesPlanos = ["si", "no", "no-seguro"] as const;
export type OpcionPlanos = (typeof opcionesPlanos)[number];

export type Icono = "vivienda" | "remodelacion" | "ampliacion" | "acabados" | "local" | "fachada";

export const idiomas = ["en", "es"] as const;
export type Idioma = (typeof idiomas)[number];

/** Idioma principal: inglés en la raíz del sitio. El español vive en /es. */
export const idiomaPrincipal: Idioma = "en";
export const rutaIdioma: Record<Idioma, string> = { en: "/", es: "/es" };
