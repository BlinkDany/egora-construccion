/**
 * Lógica pura de la solicitud de cotización: validación, armado del mensaje y enlace de WhatsApp.
 * No envía nada: solo prepara un texto que la persona revisa y decide enviar desde WhatsApp.
 * Los textos (errores y etiquetas del mensaje) salen del diccionario del idioma de la página.
 */
import { plazos, opcionesPlanos, tiposDeObra, type Diccionario, type OpcionPlanos, type Plazo, type TipoObra } from "@/i18n";

export type Solicitud = {
  nombre: string;
  /** Clave del tipo de obra (p. ej. "remodelacion"), o "" si no se eligió. */
  tipoObra: TipoObra | "";
  sector: string;
  descripcion: string;
  plazo: Plazo | "";
  planos: OpcionPlanos | "";
};

export type Errores = Partial<Record<keyof Solicitud, string>>;

export const solicitudVacia: Solicitud = {
  nombre: "",
  tipoObra: "",
  sector: "",
  descripcion: "",
  plazo: "",
  planos: "",
};

export const LIMITES = { nombre: 60, sector: 80, descripcion: 600, descripcionMin: 15 } as const;

const incluye = <T extends string>(lista: readonly T[], valor: string): valor is T => (lista as readonly string[]).includes(valor);

export function validarSolicitud(s: Solicitud, t: Diccionario): Errores {
  const e: Errores = {};
  const nombre = s.nombre.trim();
  if (nombre.length < 2) e.nombre = t.errores.nombre;
  else if (nombre.length > LIMITES.nombre) e.nombre = t.errores.maximo(LIMITES.nombre);

  if (!incluye(tiposDeObra, s.tipoObra)) e.tipoObra = t.errores.tipoObra;

  const sector = s.sector.trim();
  if (sector.length < 2) e.sector = t.errores.sector;
  else if (sector.length > LIMITES.sector) e.sector = t.errores.maximo(LIMITES.sector);

  const descripcion = s.descripcion.trim();
  if (descripcion.length < LIMITES.descripcionMin) e.descripcion = t.errores.descripcionCorta(LIMITES.descripcionMin);
  else if (descripcion.length > LIMITES.descripcion) e.descripcion = t.errores.maximo(LIMITES.descripcion);

  if (!incluye(plazos, s.plazo)) e.plazo = t.errores.plazo;
  return e;
}

/** Colapsa espacios y saltos de línea repetidos para que el mensaje quede limpio. */
function limpiar(texto: string): string {
  return texto
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join("\n");
}

/** Arma el mensaje en el idioma de la página. Llamar solo con una solicitud ya validada. */
export function armarMensaje(s: Solicitud, t: Diccionario): string {
  const m = t.mensaje;
  const lineas = [
    m.saludo(t.marca.nombre),
    "",
    `*${m.nombre}:* ${limpiar(s.nombre)}`,
    `*${m.tipoObra}:* ${s.tipoObra ? t.tiposDeObra[s.tipoObra] : ""}`,
    `*${m.sector}:* ${limpiar(s.sector)}`,
    `*${m.plazo}:* ${s.plazo ? t.plazos[s.plazo] : ""}`,
  ];
  if (incluye(opcionesPlanos, s.planos)) lineas.push(`*${m.planos}:* ${t.planos[s.planos]}`);
  lineas.push("", `*${m.necesito}*`, limpiar(s.descripcion));
  return lineas.join("\n");
}

/**
 * Enlace oficial de WhatsApp (wa.me). Con número abre el chat del negocio; sin número, WhatsApp
 * permite elegir el contacto. En ambos casos el mensaje queda escrito y la persona decide enviarlo.
 */
export function enlaceWhatsApp(mensaje: string, numero: string | null): string {
  const texto = encodeURIComponent(mensaje);
  const destino = numero ? numero.replace(/\D/g, "") : "";
  return `https://wa.me/${destino}?text=${texto}`;
}
