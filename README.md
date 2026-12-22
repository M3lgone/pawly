# Pawly — Landing page

Landing page pública de **Pawly**, una app de seguimiento de hábitos en construcción que combina rutinas diarias con una mascota virtual que crece contigo.

> La aplicación todavía no está disponible. Esta web solo presenta el concepto, sus mecánicas planificadas y el estado de desarrollo. No incluye backend, autenticación, registro ni funcionalidad real de seguimiento de hábitos.

## Stack

- [Next.js 16](https://nextjs.org) (App Router)
- React 19 y TypeScript
- Tailwind CSS 4
- [Lucide](https://lucide.dev) para iconografía
- `next/font` con Poppins autoalojada

## Puesta en marcha

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

```bash
npm run lint   # ESLint
npm run build  # Build de producción
npm start      # Servir el build
```

## Estructura

```text
app/
  globals.css            Tokens de diseño, estilos base y animaciones
  icon.svg               Favicon de la marca
  layout.tsx             Fuente, metadatos SEO y layout raíz
  page.tsx               Composición de la landing
components/
  brand/BrandLogo.tsx    Marca y símbolo de Pawly
  layout/                Navegación y footer
  pet/PetMascot.tsx      Mascota virtual en SVG (variantes clásica y constructora)
  sections/              Hero, cómo funciona, gamificación, características y construcción
  ui/                    ButtonLink y SectionHeading
lib/
  content.ts             Textos de pasos, mecánicas y características
  site.ts                Nombre, navegación y CTA del producto
```

## Personalización

- **Nombre del producto:** cambia `siteConfig.name` en `lib/site.ts`.
- **Textos:** el contenido de las secciones está en `lib/content.ts` y en los componentes de `components/sections/`.
- **Colores y sombras:** los tokens están en `app/globals.css` dentro de `@theme`.
- **URL pública:** define `NEXT_PUBLIC_SITE_URL` (por ejemplo, `https://tudominio.com`) para resolver los metadatos Open Graph con una URL absoluta.
- **Mascota:** `PetMascot` acepta las variantes `classic` y `builder`, y el recorte `full` o `face`.

## Notas de implementación

- Todo el contenido es estático y se prerenderiza; no hay rutas de API ni datos dinámicos.
- Las ilustraciones son SVG y CSS locales, sin imágenes de stock.
- Las animaciones de entrada, el parpadeo de la mascota y los flotantes se desactivan con `prefers-reduced-motion`.
- Las revelaciones al hacer scroll usan animaciones con `animation-timeline` y son progresivas: si el navegador no las soporta, el contenido se muestra normalmente.
- Los valores del panel de gamificación (nivel, XP, felicidad, energía y racha) son ejemplos ilustrativos y así se indica en la interfaz.
