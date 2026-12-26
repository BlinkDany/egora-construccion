import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/** Marca visible para todo contenido ficticio (Badge de shadcn). Se elimina al cargar obras reales. */
export function EtiquetaEjemplo({ className }: { className?: string }) {
  return (
    <Badge className={cn("border-white/15 bg-black/60 uppercase tracking-wide text-white backdrop-blur", className)}>
      Ejemplo ilustrativo
    </Badge>
  );
}
