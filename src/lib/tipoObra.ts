import { tiposDeObra, type Proyecto } from "@/content/sitio";

/**
 * Atajos «elige tu tipo de obra»: cualquier botón del sitio puede preseleccionar el tipo en el
 * formulario sin recargar la página. También se admite el enlace directo `/?tipo=Remodelación#cotizar`.
 */
export type TipoObra = (typeof tiposDeObra)[number];

const EVENTO = "solicitud:tipo-obra";

export function esTipoObra(valor: string | null | undefined): valor is TipoObra {
  return !!valor && (tiposDeObra as readonly string[]).includes(valor);
}

export const tipoPorCategoria: Record<Proyecto["categoria"], TipoObra> = {
  Construcción: "Construcción nueva",
  Remodelación: "Remodelación",
  Comercial: "Local u oficina",
};

/** Preselecciona el tipo en el formulario y lleva a la persona a la sección de cotización. */
export function elegirTipoObra(tipo: TipoObra) {
  window.dispatchEvent(new CustomEvent<TipoObra>(EVENTO, { detail: tipo }));
  const seccion = document.getElementById("cotizar");
  seccion?.scrollIntoView({ behavior: "smooth", block: "start" });
  // Lleva el foco al primer campo (sin un segundo desplazamiento) para quien navega con teclado.
  seccion?.querySelector<HTMLElement>("[name=nombre]")?.focus({ preventScroll: true });
}

/** Suscribe el formulario a los atajos. Devuelve la función para cancelar la suscripción. */
export function escucharTipoObra(alElegir: (tipo: TipoObra) => void) {
  const manejar = (e: Event) => {
    const tipo = (e as CustomEvent<string>).detail;
    if (esTipoObra(tipo)) alElegir(tipo);
  };
  window.addEventListener(EVENTO, manejar);
  return () => window.removeEventListener(EVENTO, manejar);
}
