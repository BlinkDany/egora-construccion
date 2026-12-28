import { en } from "./en";
import { es, type Diccionario } from "./es";
import type { Idioma } from "./claves";

export * from "./claves";
export type { Diccionario };

const diccionarios: Record<Idioma, Diccionario> = { en, es };

/** Diccionario del idioma pedido. Se usa igual en componentes de servidor y de cliente. */
export function textos(idioma: Idioma): Diccionario {
  return diccionarios[idioma];
}
