import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { cn } from "@/lib/utils";
import { rutaIdioma, textos, type Idioma } from "@/i18n";

// Pareja tipográfica «industrial»: Barlow Condensed (títulos en mayúsculas) + Barlow (texto).
const cuerpo = Barlow({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600", "700"] });
const titulos = Barlow_Condensed({ subsets: ["latin"], variable: "--font-titulos", weight: ["500", "600", "700", "800"] });

/** Metadatos de la página en cada idioma. */
export function metadatos(idioma: Idioma): Metadata {
  const t = textos(idioma);
  return {
    title: t.meta.titulo(t.marca.nombre),
    description: t.meta.descripcion(t.marca.eslogan),
    openGraph: { locale: t.ogLocale },
    // Prototipo con datos ficticios: no indexar hasta publicar con contenido real autorizado.
    robots: { index: false, follow: false },
  };
}

/**
 * <html> y <body> del sitio. Cada idioma tiene su propio layout raíz (grupos (en) y (es)) para que
 * el atributo lang del HTML estático sea el correcto desde el primer byte.
 */
export function RaizHtml({ idioma, children }: { idioma: Idioma; children: React.ReactNode }) {
  const otro: Idioma = idioma === "en" ? "es" : "en";
  return (
    <html lang={textos(idioma).htmlLang} className={cn("antialiased", cuerpo.variable, titulos.variable)} suppressHydrationWarning>
      {/* Este archivo es el layout raíz compartido de ambos idiomas, por eso usa <head> directamente. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        {/* Activa las animaciones de aparición solo cuando hay JavaScript (sin JS, todo queda visible). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.dataset.animar=\"\"" }} />
        <link rel="alternate" hrefLang={otro} href={rutaIdioma[otro]} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
