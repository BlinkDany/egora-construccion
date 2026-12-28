# Landing de construcción — prototipo (EGORA Technologies)

Landing de una sola página para una empresa de construcción. Combina los conceptos aprobados **A · Portafolio primero** y **B · Contacto a la vista** (EGORA, DEC-M07). Su objetivo es mostrar obras y recibir solicitudes de cotización por WhatsApp.

> ⚠️ **Prototipo con datos ficticios.** El nombre «Constructora Ejemplo», los proyectos, las respuestas frecuentes y las fotos son ejemplos y no corresponden a obras reales. Hay un aviso visible arriba, cada imagen lleva la etiqueta «Ejemplo ilustrativo» y la página tiene `noindex`.

## Idiomas

- **Inglés** es el idioma principal y vive en `/`. **Español** vive en `/es`. Cada página trae el botón para pasar al otro idioma.
- El enlace directo a un tipo de obra usa la clave, igual en ambos idiomas: `/?tipo=remodelacion#cotizar` o `/es?tipo=remodelacion#cotizar`.
- El nombre de ejemplo cambia por idioma («Sample Builders» / «Constructora Ejemplo»); al tener el nombre real se pone el mismo en los dos diccionarios.

## Stack (D64 de EGORA)

- Next.js 16.5 (App Router) + React 19 + TypeScript + Tailwind CSS 4.
- **Interfaz 100 % con [shadcn/ui](https://ui.shadcn.com/)** (estilo `radix-nova`, base Radix, iconos Lucide; CLI `shadcn@4.24.1`). Componentes en `src/components/ui/`: button, card, badge, input, textarea, label, field, native-select, toggle-group, toggle, alert, separator, dialog, accordion, dropdown-menu, carousel (Embla). Se añaden con `pnpm dlx shadcn@4.24.1 add <componente>`. El tema (paleta provisional del cliente) está en los tokens de `src/app/globals.css`. Utilidad de clases: paquete oficial `cn` (shadcn-ui/cn).
- **Exportación estática** (`output: "export"`): no hay servidor, backend, base de datos, cookies ni analítica.
- **pnpm** como gestor de paquetes, con medidas de seguridad en `pnpm-workspace.yaml`:
  - `minimumReleaseAge: 10080`: no instala versiones publicadas hace menos de 7 días.
  - Los scripts de instalación de dependencias están bloqueados (comportamiento por defecto de pnpm 10). `sharp` y `unrs-resolver` se ignoran explícitamente.

## Dirección visual (rediseño 2026-12-26, skill ui-ux-pro-max)

- **Patrón:** «Hero-Centric + portafolio» para construcción: hero a sangre con foto de obra, CTA principal único y CTA fijo en el encabezado.
- **Paleta:** grafito industrial + naranja de seguridad (`#ea580c`, texto negro ≈ 5,2:1) + rejilla de plano como textura. Las secciones oscuras usan la clase `.dark` para que los componentes de shadcn tomen los tokens oscuros.
- **Tipografía:** Barlow Condensed (títulos en mayúsculas) + Barlow (texto), vía `next/font`.
- **Secciones:** hero con atajos por tipo de obra → franja de forma de trabajo → portafolio en mosaico con galería por proyecto (Dialog + Carousel) → servicios con iconos → línea de tiempo del proceso → preguntas frecuentes (Accordion) → cotizar → pie.
- **Fotos:** banco de imágenes gratuito (Unsplash), WebP, procedencia en `public/obras/CREDITOS.md`. Son ilustrativas y llevan la etiqueta «Ejemplo ilustrativo».

## Comandos

```bash
pnpm install         # dependencias (respeta pnpm-lock.yaml)
pnpm dev             # desarrollo en http://localhost:3000
pnpm lint            # ESLint
pnpm build           # typecheck + build estático en out/
```

`out/` se puede servir desde cualquier hosting estático. **No desplegar sin autorización** (ver abajo).

## Estructura

| Ruta | Qué contiene |
|---|---|
| `src/i18n/en.ts`, `src/i18n/es.ts` | **Todos los textos**, uno por idioma: nombre, eslogan, zona, horario, servicios, proyectos, pasos, preguntas, formulario y mensaje de WhatsApp. Un cambio de contenido se hace en los dos |
| `src/i18n/claves.ts` | Claves que no dependen del idioma (tipos de obra, categorías, plazos) y rutas de cada idioma |
| `src/content/sitio.ts` | Datos sin idioma: número de WhatsApp, fotos y estructura del portafolio |
| `src/lib/solicitud.ts` | Lógica pura: validación, armado del mensaje y enlace `wa.me` |
| `src/components/FormularioSolicitud.tsx` | Formulario → vista previa del mensaje → «Abrir en WhatsApp» |
| `src/components/Proyectos.tsx` | Portafolio en mosaico con filtro (ToggleGroup) y detalle en lightbox (Dialog) |
| `src/components/GaleriaProyecto.tsx` | Galería del proyecto: carrusel con deslizar, flechas, teclado, contador y miniaturas |
| `src/components/Revelar.tsx` | Aparición suave al hacer scroll (respeta «reducir movimiento»; sin JS todo queda visible) |
| `src/components/AtajosTipoObra.tsx` | Botones del hero que preseleccionan el tipo de obra en el formulario |
| `src/lib/tipoObra.ts` | Puente entre atajos y formulario (evento del navegador; también `?tipo=…#cotizar`) |
| `src/components/MenuMovil.tsx` | Menú móvil compacto (DropdownMenu de shadcn bajo el botón) |
| `src/components/ui/` | Componentes de shadcn/ui (generados por la CLI; editables) |
| `public/obras/` | Fotos ilustrativas (WebP) y `CREDITOS.md` |
| `src/components/Landing.tsx` | Composición de la página (hero, compromisos, proyectos, servicios, proceso, preguntas, cotizar, pie) en el idioma que recibe |
| `src/app/(en)/`, `src/app/(es)/es/` | Un layout raíz por idioma: inglés en `/` (principal) y español en `/es`, cada uno con su `lang` |
| `src/components/SelectorIdioma.tsx` | Enlace a la otra versión del sitio (encabezado y pie; en teléfonos va dentro del menú) |

## Flujo de cotización

1. La persona puede elegir el tipo de obra desde el hero o desde una obra del portafolio («Quiero algo parecido»); el formulario lo preselecciona y el foco pasa al primer campo.
2. La persona llena nombre, tipo de obra, sector, descripción, plazo y, si quiere, si tiene planos.
3. Se validan los campos. Ante un error, se marca el campo con `aria-invalid` y el foco va al primer campo con problema.
4. Se muestra el mensaje para revisarlo, con opción de **editar los datos** o **copiar** el texto.
5. «Abrir en WhatsApp» abre `wa.me` con el texto ya escrito. **Nada se envía automáticamente**: la persona lo envía desde WhatsApp.
6. Mientras `numeroWhatsApp` sea `null`, WhatsApp pide elegir el contacto (modo demo, avisado en pantalla).

El formulario no guarda ni transmite datos a ningún servidor.

## Antes de publicar (checklist con el cliente)

- [ ] Nombre comercial, monograma o logotipo autorizados (`marca.nombre`, `marca.monograma` en `src/i18n/en.ts` y `es.ts`).
- [ ] Número de WhatsApp del negocio (`sitio.numeroWhatsApp`, formato `5939XXXXXXXX`).
- [ ] Servicios, zona de trabajo y horario reales, en inglés y en español.
- [ ] Fotos de obras reales con permiso; reemplazar las de `public/obras/` y quitar `EtiquetaEjemplo`.
- [ ] Confirmar la franja de forma de trabajo (`compromisos`) y las respuestas frecuentes (`preguntas`): hoy son ejemplos, no garantías.
- [ ] Datos que el cliente necesita para cotizar (ajustar los campos del formulario).
- [ ] Quitar el aviso de prototipo y el `robots: noindex` en `layout.tsx`.
- [ ] Dominio, hosting, SEO local y metadatos (Open Graph, favicon propio).
- [ ] Prueba en teléfonos reales (Android e iOS) y una ronda de cambios.
- [ ] Autorización de Esteban (EGORA) para desplegar.

## Verificación de inglés y español (2026-12-28)

- `pnpm lint` y `pnpm build` sin errores; `/` (inglés, `lang="en"`) y `/es` (español, `lang="es-EC"`) estáticas, 404 bilingüe.
- Revisado el HTML generado: textos visibles, `aria-label` y `alt` en el idioma de cada página.
- Pendiente: probar en un navegador real el formulario, los filtros, la galería y el menú en ambos idiomas (no hubo navegador en esta revisión).

## Verificación de galerías y animaciones (2026-12-27)

- `pnpm lint` y `pnpm build` sin errores.
- Chrome headless: cada tarjeta muestra su número de fotos (2–4); el detalle abre con 4 diapositivas y 4 miniaturas; «siguiente», miniatura, tecla → y vuelta al inicio actualizan el contador; las 8 imágenes cargan; capturas a 1440 y 390 px.
- Limitación conocida: Chrome headless casi no ejecuta `requestAnimationFrame`, así que el deslizamiento animado y las apariciones se validan en un navegador real.

## Verificación del rediseño (2026-12-26)

- `pnpm lint` y `pnpm build` sin errores; `/` estática.
- Capturas a 1440 px y 390 px revisadas; sin desbordamiento horizontal a 390 px.
- Chrome headless: atajo del hero → tipo «Remodelación» preseleccionado y foco en «nombre»; filtro «Comercial» → 1 obra, «Todos» → 6; lightbox abre con título y botón «Cerrar»; «Quiero algo parecido» cierra, preselecciona «Local u oficina» y enfoca «nombre»; envío vacío → 5 errores; acordeón abre; menú móvil (DropdownMenu) con los 5 enlaces; al tocar uno navega a la sección.

## Verificación de la versión anterior (2026-12-25)

- `pnpm lint` y `pnpm build` sin errores; la ruta `/` se genera como estática.
- Capturas a 1440 px y 390 px: sin desbordamiento horizontal (`scrollWidth` = 390).
- Filtro de proyectos (ToggleGroup) y menú móvil (Sheet) probados en Chrome headless.
- Prueba automatizada del formulario en Chrome headless: el envío vacío marca 5 errores y enfoca «nombre»; el mensaje queda bien armado y limpio; `&`, `#` y tildes se codifican correctamente en el enlace; se abre con `target=_blank` y `rel="noopener noreferrer"`.
- Pendiente: prueba en dispositivos físicos y revisión de diseño con el cliente.
