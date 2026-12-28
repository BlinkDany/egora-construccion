import { Badge } from "@/components/ui/badge";
import { textos, type Idioma } from "@/i18n";
import { cn } from "@/lib/utils";

/** Marca visible para todo contenido ficticio (Badge de shadcn). Se elimina al cargar obras reales. */
export function EtiquetaEjemplo({ idioma, className }: { idioma: Idioma; className?: string }) {
  return (
    <Badge className={cn("border-white/15 bg-black/60 uppercase tracking-wide text-white backdrop-blur", className)}>
      {textos(idioma).etiquetaEjemplo}
    </Badge>
  );
}
