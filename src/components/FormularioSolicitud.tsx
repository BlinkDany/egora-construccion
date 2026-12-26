"use client";

import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Check, Copy, Info, MessageCircle, Pencil } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { esTipoObra, escucharTipoObra } from "@/lib/tipoObra";
import { opcionesPlanos, plazos, sitio, tiposDeObra } from "@/content/sitio";
import {
  LIMITES,
  armarMensaje,
  enlaceWhatsApp,
  solicitudVacia,
  validarSolicitud,
  type Errores,
  type Solicitud,
} from "@/lib/solicitud";

// Tamaño cómodo para el dedo en móvil (los controles del estilo nova son compactos por defecto).
const control = "h-12 bg-card px-4 text-base md:text-base";
const boton = "h-12 px-6 text-base";

export function FormularioSolicitud() {
  const uid = useId();
  const [datos, setDatos] = useState<Solicitud>(solicitudVacia);
  const [errores, setErrores] = useState<Errores>({});
  const [mensaje, setMensaje] = useState<string | null>(null);
  const [copiado, setCopiado] = useState(false);
  const vistaPrevia = useRef<HTMLDivElement>(null);
  const formulario = useRef<HTMLFormElement>(null);

  // Atajos del sitio (hero, portafolio) y enlace directo ?tipo=… preseleccionan el tipo de obra.
  useEffect(() => {
    const elegir = (tipoObra: Solicitud["tipoObra"]) => {
      setDatos((d) => ({ ...d, tipoObra }));
      setErrores((er) => ({ ...er, tipoObra: undefined }));
      setMensaje(null);
    };
    const inicial = new URLSearchParams(window.location.search).get("tipo");
    if (esTipoObra(inicial)) elegir(inicial);
    return escucharTipoObra(elegir);
  }, []);

  const id = (campo: keyof Solicitud) => `${uid}-${campo}`;

  function cambiar(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setDatos((d) => ({ ...d, [name]: value }));
    if (errores[name as keyof Solicitud]) setErrores((er) => ({ ...er, [name]: undefined }));
  }

  function preparar(e: FormEvent) {
    e.preventDefault();
    const encontrados = validarSolicitud(datos);
    setErrores(encontrados);
    const primero = Object.keys(encontrados)[0] as keyof Solicitud | undefined;
    if (primero) {
      formulario.current?.querySelector<HTMLElement>(`[name="${primero}"]`)?.focus();
      return;
    }
    setMensaje(armarMensaje(datos, sitio.nombre));
    setCopiado(false);
    requestAnimationFrame(() => vistaPrevia.current?.focus());
  }

  async function copiar() {
    if (!mensaje) return;
    try {
      await navigator.clipboard.writeText(mensaje);
      setCopiado(true);
    } catch {
      setCopiado(false);
    }
  }

  /** Props comunes de cada control: valor, cambio y accesibilidad del error. */
  const props = (campo: keyof Solicitud) => ({
    id: id(campo),
    name: campo,
    value: datos[campo],
    onChange: cambiar,
    "aria-invalid": errores[campo] ? true : undefined,
    "aria-describedby": errores[campo] ? `${id(campo)}-error` : undefined,
  });

  const error = (campo: keyof Solicitud) =>
    errores[campo] ? <FieldError id={`${id(campo)}-error`}>{errores[campo]}</FieldError> : null;

  if (mensaje !== null) {
    return (
      <Card ref={vistaPrevia} tabIndex={-1} className="gap-5 p-2 focus:outline-none sm:p-4" aria-labelledby={`${uid}-titulo-previa`}>
        <CardHeader>
          <CardTitle id={`${uid}-titulo-previa`} className="font-heading text-2xl font-bold uppercase">
            Revisa tu mensaje
          </CardTitle>
          <CardDescription>Así llegará a WhatsApp. Podrás cambiarlo allí antes de enviarlo; nada se envía automáticamente.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <pre className="max-h-80 overflow-auto whitespace-pre-wrap rounded-lg border bg-muted/50 p-4 font-sans text-sm leading-relaxed">{mensaje}</pre>
          {sitio.numeroWhatsApp === null && (
            <Alert>
              <Info aria-hidden="true" />
              <AlertDescription>
                <span>
                  <strong>Demo:</strong> el número de WhatsApp del negocio aún no está configurado; WhatsApp te pedirá elegir a quién enviarlo.
                </span>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter className="flex-col items-stretch gap-3 border-t-0 bg-transparent sm:flex-row">
          <Button asChild className={`${boton} flex-1 bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90`}>
            <a href={enlaceWhatsApp(mensaje, sitio.numeroWhatsApp)} target="_blank" rel="noopener noreferrer">
              <MessageCircle data-icon="inline-start" aria-hidden="true" /> Abrir en WhatsApp
            </a>
          </Button>
          <Button type="button" variant="outline" className={boton} onClick={() => setMensaje(null)}>
            <Pencil data-icon="inline-start" aria-hidden="true" /> Editar datos
          </Button>
          <Button type="button" variant="ghost" className={boton} onClick={copiar}>
            {copiado ? <Check data-icon="inline-start" aria-hidden="true" /> : <Copy data-icon="inline-start" aria-hidden="true" />}
            {copiado ? "Copiado" : "Copiar"}
          </Button>
          <span className="sr-only" aria-live="polite">
            {copiado ? "Mensaje copiado al portapapeles" : ""}
          </span>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="p-2 sm:p-4">
      <CardContent>
        <form ref={formulario} onSubmit={preparar} noValidate>
          <FieldGroup>
            <Field data-invalid={!!errores.nombre || undefined}>
              <FieldLabel htmlFor={id("nombre")}>Tu nombre</FieldLabel>
              <Input type="text" autoComplete="name" maxLength={LIMITES.nombre} placeholder="Ej.: María Pérez" className={control} {...props("nombre")} />
              {error("nombre")}
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field data-invalid={!!errores.tipoObra || undefined}>
                <FieldLabel htmlFor={id("tipoObra")}>Tipo de obra</FieldLabel>
                <NativeSelect className="w-full [&_select]:h-12 [&_select]:bg-card [&_select]:pl-4 [&_select]:text-base" {...props("tipoObra")}>
                  <NativeSelectOption value="">Elige una opción</NativeSelectOption>
                  {tiposDeObra.map((t) => (
                    <NativeSelectOption key={t} value={t}>
                      {t}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
                {error("tipoObra")}
              </Field>
              <Field data-invalid={!!errores.sector || undefined}>
                <FieldLabel htmlFor={id("sector")}>Sector o ciudad</FieldLabel>
                <Input type="text" maxLength={LIMITES.sector} placeholder="Ej.: El Vergel, Cuenca" className={control} {...props("sector")} />
                {error("sector")}
              </Field>
            </div>

            <Field data-invalid={!!errores.descripcion || undefined}>
              <FieldLabel htmlFor={id("descripcion")}>¿Qué necesitas?</FieldLabel>
              <Textarea
                rows={4}
                maxLength={LIMITES.descripcion}
                placeholder="Ej.: Quiero remodelar la cocina de mi casa, unos 12 m², cambiar mesones y piso."
                className="min-h-28 bg-card px-4 py-3 text-base md:text-base"
                {...props("descripcion")}
              />
              {error("descripcion")}
              <FieldDescription className="text-right text-xs">
                {datos.descripcion.length}/{LIMITES.descripcion}
              </FieldDescription>
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field data-invalid={!!errores.plazo || undefined}>
                <FieldLabel htmlFor={id("plazo")}>¿Para cuándo?</FieldLabel>
                <NativeSelect className="w-full [&_select]:h-12 [&_select]:bg-card [&_select]:pl-4 [&_select]:text-base" {...props("plazo")}>
                  <NativeSelectOption value="">Elige un plazo</NativeSelectOption>
                  {plazos.map((p) => (
                    <NativeSelectOption key={p} value={p}>
                      {p}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
                {error("plazo")}
              </Field>
              <Field>
                <FieldLabel htmlFor={id("planos")}>
                  ¿Tienes planos? <span className="font-normal text-muted-foreground">(opcional)</span>
                </FieldLabel>
                <NativeSelect className="w-full [&_select]:h-12 [&_select]:bg-card [&_select]:pl-4 [&_select]:text-base" {...props("planos")}>
                  <NativeSelectOption value="">Prefiero no decir</NativeSelectOption>
                  {opcionesPlanos.map((p) => (
                    <NativeSelectOption key={p} value={p}>
                      {p}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </Field>
            </div>

            <Field>
              <Button type="submit" className={boton}>
                Preparar mensaje
              </Button>
              <FieldDescription className="text-xs">
                Este formulario no guarda ni envía tus datos. Solo arma un mensaje que tú revisas y decides enviar por WhatsApp.
              </FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
