import type { Viewport } from "next";
import { RaizHtml, metadatos } from "@/components/RaizHtml";
import "../globals.css";

// Inglés: idioma principal, en la raíz del sitio (/).
export const metadata = metadatos("en");
export const viewport: Viewport = { themeColor: "#0f0f10" };

export default function LayoutIngles({ children }: { children: React.ReactNode }) {
  return <RaizHtml idioma="en">{children}</RaizHtml>;
}
