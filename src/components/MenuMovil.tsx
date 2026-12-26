import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function MenuMovil({ enlaces, nombre }: { enlaces: { href: string; texto: string }[]; nombre: string }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="size-11 lg:hidden" aria-label="Abrir menú">
          <Menu aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle className="font-heading text-xl font-bold uppercase">{nombre}</SheetTitle>
          <SheetDescription>Navega por el sitio</SheetDescription>
        </SheetHeader>
        <nav aria-label="Menú móvil" className="grid gap-1 px-4">
          {enlaces.map((e) => (
            <SheetClose asChild key={e.href}>
              <Button asChild variant="ghost" className="h-12 justify-start text-base">
                <a href={e.href}>{e.texto}</a>
              </Button>
            </SheetClose>
          ))}
          <SheetClose asChild>
            <Button asChild className="mt-4 h-12 text-base">
              <a href="#cotizar">Cotizar mi obra</a>
            </Button>
          </SheetClose>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
