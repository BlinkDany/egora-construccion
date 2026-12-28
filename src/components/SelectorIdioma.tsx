import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { rutaIdioma, textos, type Idioma } from "@/i18n";
import { cn } from "@/lib/utils";

/**
 * Cambio de idioma: enlace a la misma página en el otro idioma (inglés en /, español en /es).
 * Es un enlace normal para que funcione sin JavaScript y en cualquier hosting estático.
 */
export function SelectorIdioma({ idioma, className }: { idioma: Idioma; className?: string }) {
  const otro: Idioma = idioma === "en" ? "es" : "en";
  const t = textos(idioma).selectorIdioma;
  return (
    <Button asChild variant="outline" className={cn("h-11 gap-2 px-3 text-sm font-semibold", className)}>
      <a href={rutaIdioma[otro]} hrefLang={otro} lang={otro} aria-label={t.aria}>
        <Languages className="size-4" aria-hidden="true" />
        {t.otro}
      </a>
    </Button>
  );
}
