import Image from "next/image";
import {
  ArrowRight,
  BrickWall,
  Building2,
  Camera,
  Check,
  FileText,
  Hammer,
  HardHat,
  House,
  MapPin,
  MessageCircle,
  PaintRoller,
  Ruler,
  Store,
  type LucideIcon,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { AtajosTipoObra } from "@/components/AtajosTipoObra";
import { EtiquetaEjemplo } from "@/components/EtiquetaEjemplo";
import { FormularioSolicitud } from "@/components/FormularioSolicitud";
import { MenuMovil } from "@/components/MenuMovil";
import { Proyectos } from "@/components/Proyectos";
import { Revelar } from "@/components/Revelar";
import { SelectorIdioma } from "@/components/SelectorIdioma";
import { fotos, iconosServicios, sitio } from "@/content/sitio";
import { textos, type Diccionario, type Icono, type Idioma } from "@/i18n";
import { enlaceWhatsApp } from "@/lib/solicitud";
import { cn } from "@/lib/utils";

/*
 * Landing de una sola página que combina los conceptos aprobados (EGORA, DEC-M07):
 *  A · Portafolio primero → hero con foto de obra a sangre y mosaico de proyectos justo después.
 *  B · Contacto a la vista → CTA en encabezado y hero, atajos por tipo de obra y WhatsApp flotante.
 * Dirección visual (ui-ux-pro-max · Construcción): grafito industrial, naranja de seguridad,
 * títulos condensados en mayúsculas y rejilla de plano. Componentes de shadcn/ui (src/components/ui).
 */

type Enlace = { href: string; texto: string };

const enlacesDe = (t: Diccionario): Enlace[] => [
  { href: "#proyectos", texto: t.nav.proyectos },
  { href: "#servicios", texto: t.nav.servicios },
  { href: "#proceso", texto: t.nav.proceso },
  { href: "#preguntas", texto: t.nav.preguntas },
];

/** Lo que cada sección necesita del idioma de la página. */
type Ctx = { idioma: Idioma; t: Diccionario; enlaces: Enlace[]; saludoWhatsApp: string };

const iconos: Record<Icono, LucideIcon> = {
  vivienda: House,
  remodelacion: Hammer,
  ampliacion: BrickWall,
  acabados: PaintRoller,
  local: Store,
  fachada: Building2,
};

const iconosCompromiso: LucideIcon[] = [Ruler, FileText, Camera, HardHat];

const ctaGrande = "h-13 px-7 text-base font-semibold";

/** Página completa en el idioma pedido. La usan / (inglés, principal) y /es (español). */
export function Landing({ idioma }: { idioma: Idioma }) {
  const t = textos(idioma);
  const c: Ctx = { idioma, t, enlaces: enlacesDe(t), saludoWhatsApp: enlaceWhatsApp(t.saludoWhatsApp(t.marca.nombre), sitio.numeroWhatsApp) };
  return (
    <>
      <Button asChild className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">
        <a href="#contenido">{t.saltar}</a>
      </Button>

      {/* Aviso de prototipo: obligatorio mientras haya datos ficticios */}
      <Alert className="justify-items-center rounded-none border-0 bg-black py-2 text-center text-white">
        <AlertDescription className="text-xs text-white/75">
          <span>
            {t.aviso.antes} <strong className="text-white">EGORA Technologies</strong> {t.aviso.despues}
          </span>
        </AlertDescription>
      </Alert>

      <Encabezado {...c} />

      <main id="contenido">
        <Hero {...c} />
        <FranjaCompromisos {...c} />

        <Seccion id="proyectos" eyebrow={t.seccionProyectos.eyebrow} titulo={t.seccionProyectos.titulo} intro={t.seccionProyectos.intro}>
          <Proyectos idioma={idioma} />
        </Seccion>

        <Servicios {...c} />
        <Proceso {...c} />

        <Seccion id="preguntas" eyebrow={t.preguntas.eyebrow} titulo={t.preguntas.titulo} intro={t.preguntas.intro} className="bg-muted">
          <Accordion type="single" collapsible className="rounded-2xl border bg-card px-2 sm:px-4">
            {t.preguntas.lista.map((p, i) => (
              <AccordionItem key={p.pregunta} value={`p-${i}`}>
                <AccordionTrigger className="py-5 text-left text-base font-semibold sm:text-lg">{p.pregunta}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{p.respuesta}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Seccion>

        <Cotizar {...c} />
      </main>

      <Pie {...c} />

      <Button
        asChild
        className="fixed bottom-5 right-5 z-40 size-14 rounded-full bg-whatsapp text-whatsapp-foreground shadow-xl shadow-black/30 hover:bg-whatsapp/90 sm:h-12 sm:w-auto sm:px-5"
      >
        <a href={c.saludoWhatsApp} target="_blank" rel="noopener noreferrer" aria-label={t.cta.escribirWhatsApp}>
          <MessageCircle className="size-6" aria-hidden="true" />
          <span className="hidden text-sm font-semibold sm:inline">{t.cta.whatsapp}</span>
        </a>
      </Button>
    </>
  );
}

/* ───────────────────────────── Piezas compartidas ───────────────────────────── */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-marca-texto">
      <span className="h-0.5 w-8 bg-primary" aria-hidden="true" />
      {children}
    </p>
  );
}

const estiloTitulo = "font-heading text-4xl font-bold uppercase leading-[0.95] tracking-tight text-balance sm:text-5xl lg:text-6xl";

function Seccion({
  id,
  eyebrow,
  titulo,
  intro,
  className,
  children,
}: {
  id: string;
  eyebrow: string;
  titulo: string;
  intro?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("py-20 sm:py-28", className)} aria-labelledby={`titulo-${id}`}>
      <div className="mx-auto max-w-7xl px-5">
        <Revelar className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 id={`titulo-${id}`} className={cn(estiloTitulo, "mt-4")}>
              {titulo}
            </h2>
          </div>
          {intro && <p className="max-w-md text-lg text-muted-foreground lg:justify-self-end">{intro}</p>}
        </Revelar>
        <Revelar className="mt-12" retraso={120}>
          {children}
        </Revelar>
      </div>
    </section>
  );
}

function Marca({ t }: { t: Diccionario }) {
  return (
    <a href="#" className="flex items-center gap-3" aria-label={t.marca.irAlInicio(t.marca.nombre)}>
      <span className="flex size-10 items-center justify-center rounded-md bg-primary font-heading text-lg font-extrabold text-primary-foreground" aria-hidden="true">
        {t.marca.monograma}
      </span>
      <span className="font-heading text-xl font-bold uppercase tracking-wide">{t.marca.nombre}</span>
    </a>
  );
}

/* ───────────────────────────── Secciones ───────────────────────────── */

function Encabezado({ idioma, t, enlaces }: Ctx) {
  return (
    <header className="dark sticky top-0 z-30 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5">
        <Marca t={t} />
        <nav aria-label={t.nav.principal} className="hidden lg:block">
          <ul className="flex gap-1">
            {enlaces.map((e) => (
              <li key={e.href}>
                <Button asChild variant="ghost" className="h-11 px-4 text-sm font-medium text-foreground/80 hover:text-foreground">
                  <a href={e.href}>{e.texto}</a>
                </Button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          {/* En teléfonos el cambio de idioma está en el menú, para no apretar el encabezado. */}
          <SelectorIdioma idioma={idioma} className="hidden sm:inline-flex" />
          <Button asChild className="h-11 px-5 text-sm font-semibold">
            <a href="#cotizar">
              <span className="sm:hidden">{t.cta.cotizarCorto}</span>
              <span className="hidden sm:inline">{t.cta.cotizarCompleto}</span>
            </a>
          </Button>
          <MenuMovil enlaces={enlaces} idioma={idioma} />
        </div>
      </div>
    </header>
  );
}

function Hero({ idioma, t }: Ctx) {
  const foto = fotos(idioma).hero;
  return (
    <section className="dark relative isolate overflow-hidden bg-background" aria-labelledby="titulo-hero">
      <Image src={foto.src} alt={foto.alt} fill preload sizes="100vw" className="-z-20 object-cover object-[50%_35%]" />
      {/* Capas para legibilidad: oscurecido lateral, desvanecido inferior y rejilla de plano */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/70 to-black/25" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-transparent to-transparent" aria-hidden="true" />
      <div className="fondo-plano absolute inset-0 -z-10 opacity-60" aria-hidden="true" />

      <div className="mx-auto grid min-h-[calc(100svh-6rem)] max-w-7xl gap-10 px-5 pb-16 pt-20 sm:pt-28 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:pb-24">
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
          <Eyebrow>{t.hero.eyebrow}</Eyebrow>
          <h1 id="titulo-hero" className="mt-6 font-heading text-6xl font-extrabold uppercase leading-[0.88] tracking-tight sm:text-7xl lg:text-8xl">
            {t.hero.tituloAntes} <span className="text-primary">{t.hero.tituloResalte}</span> {t.hero.tituloDespues}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80 sm:text-xl">{t.marca.eslogan}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild className={ctaGrande}>
              <a href="#cotizar">
                {t.cta.cotizarCompleto} <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline" className={cn(ctaGrande, "bg-white/5 backdrop-blur")}>
              <a href="#proyectos">{t.cta.verProyectos}</a>
            </Button>
          </div>
          <p className="mt-7 flex items-center gap-2 text-sm text-white/70">
            <MapPin className="size-4 text-primary" aria-hidden="true" /> {t.marca.zona}
          </p>
        </div>

        <Card className="animate-in fade-in slide-in-from-bottom-10 gap-5 bg-card/75 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl delay-150 duration-700 lg:mb-2">
          <div>
            <p className="font-heading text-3xl font-bold uppercase leading-none">{t.hero.tarjetaTitulo}</p>
            <p className="mt-2 text-sm text-muted-foreground">{t.hero.tarjetaTexto}</p>
          </div>
          <AtajosTipoObra idioma={idioma} />
          <Separator />
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <Check className="size-4 text-primary" aria-hidden="true" /> {t.hero.sinCompromiso}
          </p>
        </Card>
      </div>

      <EtiquetaEjemplo idioma={idioma} className="absolute bottom-4 right-4 hidden sm:inline-flex" />
    </section>
  );
}

function FranjaCompromisos({ t }: Ctx) {
  return (
    <section aria-label={t.formaDeTrabajo} className="bg-primary text-primary-foreground">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {t.compromisos.map((c, i) => {
          const Icono = iconosCompromiso[i];
          return (
            <li
              key={c.titulo}
              className={cn(
                "flex items-start gap-3 px-5 py-6 sm:items-center",
                i % 2 === 1 && "border-l border-black/15",
                i === 2 && "border-t border-black/15 lg:border-l lg:border-t-0",
                i === 3 && "border-t border-black/15 lg:border-t-0",
              )}
            >
              <Icono className="mt-0.5 size-6 shrink-0 sm:mt-0" aria-hidden="true" />
              <span>
                <span className="block font-heading text-lg font-bold uppercase leading-tight">{c.titulo}</span>
                <span className="block text-sm text-black/75">{c.texto}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Servicios({ idioma, t }: Ctx) {
  const foto = fotos(idioma).servicios;
  return (
    <section id="servicios" className="fondo-plano border-y bg-muted py-20 sm:py-28" aria-labelledby="titulo-servicios">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.3fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>{t.servicios.eyebrow}</Eyebrow>
          <h2 id="titulo-servicios" className={cn(estiloTitulo, "mt-4")}>
            {t.servicios.titulo}
          </h2>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">{t.servicios.intro}</p>
          <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src={foto.src} alt={foto.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            <EtiquetaEjemplo idioma={idioma} className="absolute left-3 top-3" />
          </div>
        </div>

        <ul className="grid content-start gap-4 sm:grid-cols-2">
          {iconosServicios.map((icono, i) => {
            const Icono = iconos[icono];
            const s = t.servicios.lista[icono];
            return (
              <li key={s.titulo} className="flex">
                <Revelar className="flex w-full" retraso={(i % 2) * 100 + Math.floor(i / 2) * 60}>
                <Card className="group w-full gap-0 border border-transparent bg-card p-0 shadow-sm ring-0 transition-[border-color,box-shadow] duration-200 hover:border-primary hover:shadow-lg">
                  <CardHeader className="gap-3 p-6">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="flex size-12 items-center justify-center rounded-lg bg-foreground text-background transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icono className="size-6" aria-hidden="true" />
                      </span>
                      <span className="font-heading text-2xl font-bold text-muted-foreground/50" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <CardTitle className="font-heading text-2xl font-bold uppercase leading-none">{s.titulo}</CardTitle>
                    <CardDescription className="text-base">{s.texto}</CardDescription>
                  </CardHeader>
                </Card>
                </Revelar>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Proceso({ t }: Ctx) {
  return (
    <section id="proceso" className="dark fondo-plano bg-background py-20 sm:py-28" aria-labelledby="titulo-proceso">
      <div className="mx-auto max-w-7xl px-5">
        <Revelar>
          <Eyebrow>{t.proceso.eyebrow}</Eyebrow>
          <h2 id="titulo-proceso" className={cn(estiloTitulo, "mt-4 max-w-3xl")}>
            {t.proceso.titulo}
          </h2>
        </Revelar>

        <ol className="mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
          {t.proceso.pasos.map((p, i) => (
            <li key={p.titulo} className="relative">
              <Revelar className="relative h-full border-l-2 border-border pl-6 md:border-l-0 md:border-t-2 md:pl-0 md:pt-8" retraso={i * 120}>
              {/* Hito sobre la línea de tiempo */}
              <span className="absolute -left-[7px] top-1 size-3 rounded-full bg-primary ring-4 ring-background md:-top-[7px] md:left-0" aria-hidden="true" />
              <span className="font-heading text-6xl font-extrabold leading-none text-primary" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-heading text-2xl font-bold uppercase leading-tight">
                <span className="sr-only">{t.proceso.paso(i + 1)}</span>
                {p.titulo}
              </h3>
              <p className="mt-2 text-muted-foreground">{p.texto}</p>
              </Revelar>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Cotizar({ idioma, t }: Ctx) {
  return (
    <section id="cotizar" className="dark relative isolate bg-card py-20 sm:py-28" aria-labelledby="titulo-cotizar">
      <div className="fondo-plano absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.15fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <Eyebrow>{t.cotizar.eyebrow}</Eyebrow>
          <h2 id="titulo-cotizar" className={cn(estiloTitulo, "mt-4")}>
            {t.cotizar.titulo}
          </h2>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">{t.cotizar.intro}</p>
          <ul className="mt-8 grid gap-3">
            {[...t.cotizar.puntos, t.marca.zona, t.marca.horario].map((punto) => (
              <li key={punto} className="flex items-center gap-3">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/15">
                  <Check className="size-4 text-primary" aria-hidden="true" />
                </span>
                {punto}
              </li>
            ))}
          </ul>
        </div>
        <FormularioSolicitud idioma={idioma} />
      </div>
    </section>
  );
}

function Pie({ idioma, t, enlaces, saludoWhatsApp }: Ctx) {
  return (
    <footer className="dark border-t bg-background text-muted-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 text-sm sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="text-foreground">
          <Marca t={t} />
          <p className="mt-4 max-w-xs text-muted-foreground">{t.marca.eslogan}</p>
        </div>
        <nav aria-label={t.nav.pie}>
          <p className="font-heading text-base font-bold uppercase tracking-wide text-foreground">{t.pie.sitio}</p>
          <ul className="mt-3 grid gap-1">
            {enlaces.map((e) => (
              <li key={e.href}>
                <Button asChild variant="link" className="h-9 px-0 text-sm text-muted-foreground hover:text-foreground">
                  <a href={e.href}>{e.texto}</a>
                </Button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-2">
          <p className="font-heading text-base font-bold uppercase tracking-wide text-foreground">{t.pie.contacto}</p>
          <p>{t.marca.zona}</p>
          <p>{t.marca.horario}</p>
          <Button asChild variant="link" className="h-9 px-0 text-sm">
            <a href={saludoWhatsApp} target="_blank" rel="noopener noreferrer">
              {t.cta.escribenos} <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </a>
          </Button>
          <div className="pt-2">
            <SelectorIdioma idioma={idioma} />
          </div>
        </div>
      </div>
      <Separator />
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 pb-24 text-xs sm:flex-row sm:justify-between sm:pb-6">
        <p>{t.pie.derechos(new Date().getFullYear(), t.marca.nombre)}</p>
        <p>{t.pie.desarrollado}</p>
      </div>
    </footer>
  );
}
