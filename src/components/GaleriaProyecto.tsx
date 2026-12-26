"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import type { Imagen } from "@/content/sitio";
import { EtiquetaEjemplo } from "./EtiquetaEjemplo";

/** Texto visible de la foto: el alt sin la aclaración final «(foto ilustrativa…)». */
const leyenda = (img: Imagen) => img.alt.replace(/\s*\(foto ilustrativa[^)]*\)$/, "");

/**
 * Galería del detalle de un proyecto (Carousel de shadcn/ui, sobre Embla):
 * deslizar con el dedo, flechas, teclado (← →), contador y miniaturas.
 */
export function GaleriaProyecto({ imagenes, titulo }: { imagenes: Imagen[]; titulo: string }) {
  const [api, setApi] = useState<CarouselApi>();
  const [actual, setActual] = useState(0);
  const varias = imagenes.length > 1;
  const raiz = useRef<HTMLDivElement>(null);

  // El diálogo entra con una animación de escala: Embla mide durante esa animación y las fotos quedan
  // desplazadas. Se vuelve a medir cuando la animación termina (con un respaldo por tiempo).
  useEffect(() => {
    if (!api) return;
    const remedir = () => api.reInit();
    const dialogo = raiz.current?.closest("[data-slot=dialog-content]");
    dialogo?.addEventListener("animationend", remedir, { once: true });
    const respaldo = window.setTimeout(remedir, 400);
    return () => {
      dialogo?.removeEventListener("animationend", remedir);
      window.clearTimeout(respaldo);
    };
  }, [api]);

  useEffect(() => {
    if (!api) return;
    const sincronizar = () => setActual(api.selectedScrollSnap());
    api.on("select", sincronizar).on("reInit", sincronizar);
    return () => {
      api.off("select", sincronizar).off("reInit", sincronizar);
    };
  }, [api]);

  return (
    <div ref={raiz} className="bg-black">
      <Carousel setApi={setApi} opts={{ loop: varias }} aria-label={`Fotos de ${titulo}`} className="relative">
        <CarouselContent className="-ml-0">
          {imagenes.map((img, i) => (
            <CarouselItem key={img.src} className="pl-0" aria-label={`Foto ${i + 1} de ${imagenes.length}`}>
              <figure className="relative aspect-[4/3] sm:aspect-[16/10]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  loading="eager"
                  sizes="(min-width: 768px) 56rem, 100vw"
                  className="object-contain"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent py-3 pl-4 pr-20 pt-10 text-sm text-white/90">
                  {leyenda(img)}
                </figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>

        <EtiquetaEjemplo className="absolute left-4 top-4" />
        {varias && (
          <>
            <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold tabular-nums text-white backdrop-blur" aria-live="polite">
              {actual + 1} / {imagenes.length}
            </span>
            <CarouselPrevious className="left-3 size-11 border-white/20 bg-black/55 text-white backdrop-blur hover:bg-black/75 hover:text-white" />
            <CarouselNext className="right-3 size-11 border-white/20 bg-black/55 text-white backdrop-blur hover:bg-black/75 hover:text-white" />
          </>
        )}
      </Carousel>

      {varias && (
        <ul className="flex gap-2 overflow-x-auto bg-black px-4 py-3" aria-label="Miniaturas">
          {imagenes.map((img, i) => (
            <li key={img.src} className="shrink-0">
              <button
                type="button"
                onClick={() => api?.scrollTo(i)}
                aria-label={`Ver foto ${i + 1}: ${leyenda(img)}`}
                aria-current={i === actual ? "true" : undefined}
                className={cn(
                  "relative block h-14 w-20 overflow-hidden rounded-md opacity-60 ring-2 ring-transparent transition hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-ring",
                  i === actual && "opacity-100 ring-primary",
                )}
              >
                <Image src={img.src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
