import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { cn } from "@/lib/utils";
import { sitio } from "@/content/sitio";
import "./globals.css";

// Pareja tipográfica «industrial»: Barlow Condensed (títulos en mayúsculas) + Barlow (texto).
const cuerpo = Barlow({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600", "700"] });
const titulos = Barlow_Condensed({ subsets: ["latin"], variable: "--font-titulos", weight: ["500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: `${sitio.nombre} — Construcción y remodelación`,
  description: `${sitio.eslogan} Cotiza tu obra por WhatsApp.`,
  // Prototipo con datos ficticios: no indexar hasta publicar con contenido real autorizado.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0f0f10",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-EC" className={cn("antialiased", cuerpo.variable, titulos.variable)} suppressHydrationWarning>
      <head>
        {/* Activa las animaciones de aparición solo cuando hay JavaScript (sin JS, todo queda visible). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.dataset.animar=\"\"" }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
