"use client";

import { Button } from "@/components/ui/button";
import { elegirTipoObra, type TipoObra } from "@/lib/tipoObra";

const atajos: TipoObra[] = ["Construcción nueva", "Remodelación", "Ampliación", "Acabados", "Local u oficina", "Fachada o cubierta"];

/** Botones del hero: eligen el tipo de obra y llevan al formulario de cotización. */
export function AtajosTipoObra() {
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
            {tipo}
          </Button>
        </li>
      ))}
    </ul>
  );
}
