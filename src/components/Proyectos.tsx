"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Clock, Images, MapPin, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";
import { elegirTipoObra, tipoPorCategoria } from "@/lib/tipoObra";
import { proyectos, type Proyecto } from "@/content/sitio";
import { categorias, textos, type Categoria, type Idioma } from "@/i18n";
import { EtiquetaEjemplo } from "./EtiquetaEjemplo";
import { GaleriaProyecto } from "./GaleriaProyecto";
import { Revelar } from "./Revelar";

type Filtro = "todos" | Categoria;
const filtros: Filtro[] = ["todos", ...categorias];

/*
 * Mosaico (bento) para la vista «Todos» en escritorio: 4 columnas, celdas de distinto tamaño.
 * Con un filtro activo se usa una rejilla uniforme para no dejar huecos.
 */
const mosaico = [
  "lg:col-span-2 lg:row-span-2",
  "lg:row-span-2",
  "",
  "",
  "lg:col-span-2",
  "lg:col-span-2",
];

export function Proyectos({ idioma }: { idioma: Idioma }) {
  const t = textos(idioma);
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const visibles = proyectos(idioma).filter((p) => filtro === "todos" || p.categoria === filtro);
  const enMosaico = filtro === "todos";

  return (
    <div>
      <ToggleGroup
        type="single"
        variant="outline"
        value={filtro}
        // Radix devuelve "" al volver a pulsar el activo: se mantiene siempre un filtro.
        onValueChange={(v) => v && setFiltro(v as Filtro)}
        aria-label={t.filtros.aria}
        className="mb-8 flex-wrap"
      >
        {filtros.map((f) => (
          <ToggleGroupItem
            key={f}
            value={f}
            className="h-11 px-5 font-heading text-base font-semibold uppercase tracking-wide data-[state=on]:bg-foreground data-[state=on]:text-background"
          >
            {f === "todos" ? t.filtros.todos : t.categorias[f]}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <ul
        className={cn(
          "grid gap-4 sm:grid-cols-2",
          enMosaico ? "auto-rows-[16rem] lg:grid-cols-4 lg:auto-rows-[15rem]" : "auto-rows-[18rem] lg:grid-cols-3",
        )}
        aria-live="polite"
      >
        {visibles.map((p, i) => (
          <li key={p.id} className={cn(enMosaico && mosaico[i])}>
            <Revelar className="size-full" retraso={i * 70}>
              <TarjetaProyecto proyecto={p} destacado={enMosaico && i === 0} idioma={idioma} />
            </Revelar>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TarjetaProyecto({ proyecto: p, destacado, idioma }: { proyecto: Proyecto; destacado: boolean; idioma: Idioma }) {
  const t = textos(idioma);
  const tp = t.tarjetaProyecto;
  const categoria = t.categorias[p.categoria];
  // Si la persona pide «algo parecido», al cerrar no se devuelve el foco a la tarjeta: se va al formulario.
  const irAlFormulario = useRef(false);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="group relative block size-full overflow-hidden rounded-2xl bg-muted text-left text-white outline-none focus-visible:ring-4 focus-visible:ring-ring"
          aria-label={tp.verDetalle(p.titulo)}
        >
          <Image
            src={p.imagen.src}
            alt={p.imagen.alt}
            fill
            sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {/* Degradado inferior para que el texto sea legible sobre cualquier foto */}
          <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" aria-hidden="true" />
          <span className="absolute left-3 top-3 flex flex-wrap gap-2">
            <EtiquetaEjemplo idioma={idioma} />
          </span>
          {/* Cuántas fotos tiene la galería del proyecto */}
          <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold backdrop-blur transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <Images className="size-3.5" aria-hidden="true" />
            {tp.fotos(p.galeria.length + 1)}
          </span>
          <span className="absolute inset-x-0 bottom-0 p-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-orange-300">{categoria}</span>
            <span className={cn("mt-1 block font-heading font-bold uppercase leading-none", destacado ? "text-4xl sm:text-5xl" : "text-2xl")}>
              {p.titulo}
            </span>
            <span
              className={cn(
                "mt-2 block max-w-md text-sm text-white/80",
                destacado ? "" : "line-clamp-2 lg:max-h-0 lg:opacity-0 lg:transition-all lg:duration-300 lg:group-hover:max-h-12 lg:group-hover:opacity-100 lg:group-focus-visible:max-h-12 lg:group-focus-visible:opacity-100",
              )}
            >
              {p.resumen}
            </span>
          </span>
        </button>
      </DialogTrigger>

      <DialogContent
        className="max-h-[92svh] gap-0 overflow-y-auto p-0 sm:max-w-4xl"
        showCloseButton={false}
        onCloseAutoFocus={(e) => {
          if (!irAlFormulario.current) return;
          irAlFormulario.current = false;
          e.preventDefault();
          elegirTipoObra(tipoPorCategoria[p.categoria]);
        }}
      >
        <GaleriaProyecto imagenes={[p.imagen, ...p.galeria]} titulo={p.titulo} idioma={idioma} />
        <DialogClose asChild>
          <Button
            variant="outline"
            size="icon"
            className="absolute right-3 top-3 z-10 size-11 rounded-full border-white/20 bg-black/55 text-white backdrop-blur hover:bg-black/75 hover:text-white"
          >
            <X aria-hidden="true" />
            <span className="sr-only">{tp.cerrar}</span>
          </Button>
        </DialogClose>
        <div className="grid gap-5 p-6">
          <DialogHeader className="gap-2 text-left">
            <Badge variant="secondary" className="w-fit">
              {categoria}
            </Badge>
            <DialogTitle className="font-heading text-3xl font-bold uppercase leading-none">{p.titulo}</DialogTitle>
            <DialogDescription className="text-base">{p.resumen}</DialogDescription>
          </DialogHeader>
          <dl className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <MapPin className="size-4" aria-hidden="true" />
              <dt className="sr-only">{tp.ubicacion}</dt>
              <dd>{p.sector}</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="size-4" aria-hidden="true" />
              <dt className="sr-only">{tp.duracion}</dt>
              <dd>{p.duracion}</dd>
            </div>
          </dl>
          <DialogFooter className="mx-0 mb-0 border-0 bg-transparent p-0 sm:justify-start">
            <DialogClose asChild>
              <Button className="h-12 px-6 text-base font-semibold" onClick={() => (irAlFormulario.current = true)}>
                {tp.algoParecido} <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </Button>
            </DialogClose>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}
