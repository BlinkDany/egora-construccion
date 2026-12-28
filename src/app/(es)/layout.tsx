import type { Viewport } from "next";
import { RaizHtml, metadatos } from "@/components/RaizHtml";
import "../globals.css";

// Español: segundo idioma, en /es.
export const metadata = metadatos("es");
export const viewport: Viewport = { themeColor: "#0f0f10" };

export default function LayoutEspanol({ children }: { children: React.ReactNode }) {
  return <RaizHtml idioma="es">{children}</RaizHtml>;
}
