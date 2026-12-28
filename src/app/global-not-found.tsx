import type { Metadata } from "next";
import Link from "next/link";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { cn } from "@/lib/utils";
import { textos } from "@/i18n";
import "./globals.css";

const cuerpo = Barlow({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "600"] });
const titulos = Barlow_Condensed({ subsets: ["latin"], variable: "--font-titulos", weight: ["700"] });

const en = textos("en");

export const metadata: Metadata = {
  title: `404 — ${en.marca.nombre}`,
  robots: { index: false, follow: false },
};

/** 404 bilingüe (inglés primero): con un layout raíz por idioma no hay un layout común para el 404. */
export default function NoEncontrada() {
  return (
    <html lang="en" className={cn("dark antialiased", cuerpo.variable, titulos.variable)}>
      <body className="grid min-h-dvh place-items-center bg-background px-5 text-foreground">
        <main className="max-w-md text-center">
          <p className="font-heading text-7xl font-bold text-primary">404</p>
          <h1 className="mt-4 font-heading text-3xl font-bold uppercase">Page not found</h1>
          <p className="mt-2 text-muted-foreground" lang="es">Página no encontrada</p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href="/" className="inline-flex h-11 items-center rounded-md bg-primary px-5 font-semibold text-primary-foreground">
              Home
            </Link>
            <Link href="/es" lang="es" className="inline-flex h-11 items-center rounded-md border px-5 font-semibold">
              Inicio
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
