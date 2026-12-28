"use client";

import { Button } from "@/components/ui/button";
import { textos, type Idioma, type TipoObra } from "@/i18n";
import { elegirTipoObra } from "@/lib/tipoObra";

const atajos: TipoObra[] = ["nueva", "remodelacion", "ampliacion", "acabados", "local", "fachada"];

/** Botones del hero: eligen el tipo de obra y llevan al formulario de cotización. */
export function AtajosTipoObra({ idioma }: { idioma: Idioma }) {
  const t = textos(idioma);
  return (
    <ul className="flex flex-wrap gap-2">
      {atajos.map((tipo) => (
        <li key={tipo}>
          <Button
            type="button"
            variant="outline"
            className="h-11 rounded-full px-4 text-sm"
            onClick={() => elegirTipoObra(tipo)}
          >
            {t.tiposDeObra[tipo]}
          </Button>
        </li>
      ))}
    </ul>
  );
}
