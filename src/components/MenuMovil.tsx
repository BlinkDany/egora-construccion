"use client";

import { useRef, useState } from "react";
import { ArrowRight, Languages, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { rutaIdioma, textos, type Idioma } from "@/i18n";

/** Menú compacto para móvil y tablet: un pequeño desplegable bajo el botón (DropdownMenu de shadcn). */
export function MenuMovil({ enlaces, idioma }: { enlaces: { href: string; texto: string }[]; idioma: Idioma }) {
  const t = textos(idioma);
  const otro: Idioma = idioma === "en" ? "es" : "en";
  const [abierto, setAbierto] = useState(false);
  // Sección elegida: se navega cuando el menú ya se cerró. Si se navega mientras está abierto, el bloqueo
  // de scroll y la devolución del foco al botón cancelan el salto (pasaba en teléfonos reales).
  // Se registra con onSelect del ítem: no usar preventDefault en el clic del enlace, porque Radix lo toma
  // como «no seleccionar» y el menú no se cierra.
  const destino = useRef<string | null>(null);

  const navegar = (e: Event) => {
    const href = destino.current;
    if (!href) return;
    destino.current = null;
    e.preventDefault(); // no devolver el foco al botón del menú
    const seccion = document.querySelector<HTMLElement>(href);
    if (!seccion) return;
    if (location.hash !== href) history.pushState(null, "", href);
    const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    seccion.scrollIntoView({ behavior: suave ? "smooth" : "auto", block: "start" });
    // Foco a la sección (sin otro desplazamiento) para lectores de pantalla y teclado.
    seccion.setAttribute("tabindex", "-1");
    seccion.focus({ preventScroll: true });
  };

  return (
    <DropdownMenu open={abierto} onOpenChange={setAbierto} modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="size-11 lg:hidden" aria-label={abierto ? t.menu.cerrar : t.menu.abrir}>
          {abierto ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </DropdownMenuTrigger>
      {/* «dark» para que el desplegable combine con el encabezado oscuro */}
      <DropdownMenuContent align="end" sideOffset={10} className="dark w-60 rounded-xl p-2 shadow-xl shadow-black/40" onCloseAutoFocus={navegar}>
        {enlaces.map((e) => (
          <DropdownMenuItem key={e.href} asChild className="h-11 rounded-lg px-3 text-base" onSelect={() => (destino.current = e.href)}>
            <a href={e.href}>
              {e.texto}
            </a>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator className="my-2" />
        {/* Cambio de idioma: navegación normal a la otra versión de la página. */}
        <DropdownMenuItem asChild className="h-11 rounded-lg px-3 text-base">
          <a href={rutaIdioma[otro]} hrefLang={otro} lang={otro} aria-label={t.selectorIdioma.aria}>
            <Languages aria-hidden="true" /> {t.selectorIdioma.otro}
          </a>
        </DropdownMenuItem>
        <DropdownMenuItem
          asChild
          onSelect={() => (destino.current = "#cotizar")}
          className="h-11 justify-between rounded-lg bg-primary px-3 text-base font-semibold text-primary-foreground focus:bg-primary/90 focus:text-primary-foreground"
        >
          <a href="#cotizar">
            {t.cta.cotizarCompleto} <ArrowRight aria-hidden="true" />
          </a>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
