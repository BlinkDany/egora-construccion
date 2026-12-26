"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Aparición suave al entrar en pantalla (IntersectionObserver + CSS en globals.css).
 * Solo se oculta si el layout marcó <html data-animar> (hay JS) y no se pide reducir movimiento.
 */
export function Revelar({ children, className, retraso = 0 }: { children: ReactNode; className?: string; retraso?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        el.dataset.visible = "";
        observador.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  return (
    <div ref={ref} data-revelar="" className={cn(className)} style={{ "--retraso": `${retraso}ms` } as CSSProperties}>
      {children}
    </div>
  );
}
