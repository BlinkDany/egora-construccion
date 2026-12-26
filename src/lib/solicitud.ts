/**
 * Lógica pura de la solicitud de cotización: validación, armado del mensaje y enlace de WhatsApp.
 * No envía nada: solo prepara un texto que la persona revisa y decide enviar desde WhatsApp.
 */

export type Solicitud = {
  nombre: string;
  tipoObra: string;
  sector: string;
  descripcion: string;
  plazo: string;
  planos: string;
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

export function validarSolicitud(s: Solicitud): Errores {
  const e: Errores = {};
  const nombre = s.nombre.trim();
  if (nombre.length < 2) e.nombre = "Escribe tu nombre.";
  else if (nombre.length > LIMITES.nombre) e.nombre = `Máximo ${LIMITES.nombre} caracteres.`;

  if (!s.tipoObra) e.tipoObra = "Elige el tipo de obra.";

  const sector = s.sector.trim();
  if (sector.length < 2) e.sector = "Indica el sector o la ciudad de la obra.";
  else if (sector.length > LIMITES.sector) e.sector = `Máximo ${LIMITES.sector} caracteres.`;

  const descripcion = s.descripcion.trim();
  if (descripcion.length < LIMITES.descripcionMin)
    e.descripcion = `Cuéntanos un poco más (mínimo ${LIMITES.descripcionMin} caracteres).`;
  else if (descripcion.length > LIMITES.descripcion)
    e.descripcion = `Máximo ${LIMITES.descripcion} caracteres.`;

  if (!s.plazo) e.plazo = "Elige un plazo aproximado.";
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

export function armarMensaje(s: Solicitud, nombreNegocio: string): string {
  const lineas = [
    `Hola, ${nombreNegocio}. Quiero solicitar una cotización.`,
    "",
    `*Nombre:* ${limpiar(s.nombre)}`,
    `*Tipo de obra:* ${s.tipoObra}`,
    `*Sector:* ${limpiar(s.sector)}`,
    `*Plazo:* ${s.plazo}`,
  ];
  if (s.planos) lineas.push(`*Planos:* ${s.planos}`);
  lineas.push("", "*Lo que necesito:*", limpiar(s.descripcion));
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
