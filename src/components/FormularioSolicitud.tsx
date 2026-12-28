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
import { sitio } from "@/content/sitio";
import { opcionesPlanos, plazos, textos, tiposDeObra, type Idioma } from "@/i18n";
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

export function FormularioSolicitud({ idioma }: { idioma: Idioma }) {
  const t = textos(idioma);
  const tf = t.formulario;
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
    const encontrados = validarSolicitud(datos, t);
    setErrores(encontrados);
    const primero = Object.keys(encontrados)[0] as keyof Solicitud | undefined;
    if (primero) {
      formulario.current?.querySelector<HTMLElement>(`[name="${primero}"]`)?.focus();
      return;
    }
    setMensaje(armarMensaje(datos, t));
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
            {tf.revisa}
          </CardTitle>
          <CardDescription>{tf.revisaTexto}</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <pre className="max-h-80 overflow-auto whitespace-pre-wrap rounded-lg border bg-muted/50 p-4 font-sans text-sm leading-relaxed">{mensaje}</pre>
          {sitio.numeroWhatsApp === null && (
            <Alert>
              <Info aria-hidden="true" />
              <AlertDescription>
                <span>
                  <strong>{tf.demoTitulo}</strong> {tf.demoTexto}
                </span>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter className="flex-col items-stretch gap-3 border-t-0 bg-transparent sm:flex-row">
          <Button asChild className={`${boton} flex-1 bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90`}>
            <a href={enlaceWhatsApp(mensaje, sitio.numeroWhatsApp)} target="_blank" rel="noopener noreferrer">
              <MessageCircle data-icon="inline-start" aria-hidden="true" /> {tf.abrirWhatsApp}
            </a>
          </Button>
          <Button type="button" variant="outline" className={boton} onClick={() => setMensaje(null)}>
            <Pencil data-icon="inline-start" aria-hidden="true" /> {tf.editar}
          </Button>
          <Button type="button" variant="ghost" className={boton} onClick={copiar}>
            {copiado ? <Check data-icon="inline-start" aria-hidden="true" /> : <Copy data-icon="inline-start" aria-hidden="true" />}
            {copiado ? tf.copiado : tf.copiar}
          </Button>
          <span className="sr-only" aria-live="polite">
            {copiado ? tf.copiadoAviso : ""}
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
              <FieldLabel htmlFor={id("nombre")}>{tf.nombre}</FieldLabel>
              <Input type="text" autoComplete="name" maxLength={LIMITES.nombre} placeholder={tf.nombreEjemplo} className={control} {...props("nombre")} />
              {error("nombre")}
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field data-invalid={!!errores.tipoObra || undefined}>
                <FieldLabel htmlFor={id("tipoObra")}>{tf.tipoObra}</FieldLabel>
                <NativeSelect className="w-full [&_select]:h-12 [&_select]:bg-card [&_select]:pl-4 [&_select]:text-base" {...props("tipoObra")}>
                  <NativeSelectOption value="">{tf.eligeOpcion}</NativeSelectOption>
                  {tiposDeObra.map((tipo) => (
                    <NativeSelectOption key={tipo} value={tipo}>
                      {t.tiposDeObra[tipo]}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
                {error("tipoObra")}
              </Field>
              <Field data-invalid={!!errores.sector || undefined}>
                <FieldLabel htmlFor={id("sector")}>{tf.sector}</FieldLabel>
                <Input type="text" maxLength={LIMITES.sector} placeholder={tf.sectorEjemplo} className={control} {...props("sector")} />
                {error("sector")}
              </Field>
            </div>

            <Field data-invalid={!!errores.descripcion || undefined}>
              <FieldLabel htmlFor={id("descripcion")}>{tf.descripcion}</FieldLabel>
              <Textarea
                rows={4}
                maxLength={LIMITES.descripcion}
                placeholder={tf.descripcionEjemplo}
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
                <FieldLabel htmlFor={id("plazo")}>{tf.plazo}</FieldLabel>
                <NativeSelect className="w-full [&_select]:h-12 [&_select]:bg-card [&_select]:pl-4 [&_select]:text-base" {...props("plazo")}>
                  <NativeSelectOption value="">{tf.eligePlazo}</NativeSelectOption>
                  {plazos.map((p) => (
                    <NativeSelectOption key={p} value={p}>
                      {t.plazos[p]}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
                {error("plazo")}
              </Field>
              <Field>
                <FieldLabel htmlFor={id("planos")}>
                  {tf.planos} <span className="font-normal text-muted-foreground">{tf.opcional}</span>
                </FieldLabel>
                <NativeSelect className="w-full [&_select]:h-12 [&_select]:bg-card [&_select]:pl-4 [&_select]:text-base" {...props("planos")}>
                  <NativeSelectOption value="">{tf.prefieroNoDecir}</NativeSelectOption>
                  {opcionesPlanos.map((p) => (
                    <NativeSelectOption key={p} value={p}>
                      {t.planos[p]}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </Field>
            </div>

            <Field>
              <Button type="submit" className={boton}>
                {tf.preparar}
              </Button>
              <FieldDescription className="text-xs">
                {tf.privacidad}
              </FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
