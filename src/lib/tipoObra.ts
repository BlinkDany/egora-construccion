import { tiposDeObra, type Categoria, type TipoObra } from "@/i18n";

/**
 * Atajos «elige tu tipo de obra»: cualquier botón del sitio puede preseleccionar el tipo en el
 * formulario sin recargar la página. También se admite el enlace directo con la clave del tipo,
 * en cualquier idioma: `/?tipo=remodelacion#cotizar` o `/es?tipo=remodelacion#cotizar`.
 */
export type { TipoObra };

const EVENTO = "solicitud:tipo-obra";

export function esTipoObra(valor: string | null | undefined): valor is TipoObra {
  return !!valor && (tiposDeObra as readonly string[]).includes(valor);
}

export const tipoPorCategoria: Record<Categoria, TipoObra> = {
  construccion: "nueva",
  remodelacion: "remodelacion",
  comercial: "local",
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
