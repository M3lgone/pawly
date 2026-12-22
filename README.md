# Pawly — Landing page

Public landing page for **Pawly**, a habit-tracking app currently in development that pairs everyday routines with a virtual pet who grows alongside you.

> The app is not available yet. This website only introduces the concept, its planned mechanics, and the current state of development. It does not include a backend, authentication, sign-up, or real habit-tracking functionality.

## Stack

- [Next.js 16](https://nextjs.org) (App Router)
- React 19 and TypeScript
- Tailwind CSS 4
- [Lucide](https://lucide.dev) for icons
- `next/font` with self-hosted Poppins

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint   # ESLint
npm run build  # Production build
npm start      # Serve the production build
```

## Structure

```text
app/
  globals.css            Design tokens, base styles, and animations
  icon.svg               Brand favicon
  layout.tsx             Font, SEO metadata, and root layout
  page.tsx               Landing page composition
components/
  brand/BrandLogo.tsx    Pawly brand and symbol
  layout/                Navigation and footer
  pet/PetMascot.tsx      Virtual pet SVG (classic and builder variants)
  sections/              Hero, how it works, gamification, features, and construction
  ui/                    ButtonLink and SectionHeading
lib/
  content.ts             Copy for steps, mechanics, and features
  site.ts                Product name, navigation, and CTA
```

## Customization

- **Product name:** update `siteConfig.name` in `lib/site.ts`.
- **Copy:** section content lives in `lib/content.ts` and in the components under `components/sections/`.
- **Colors and shadows:** tokens are defined in `app/globals.css` inside `@theme`.
- **Public URL:** set `NEXT_PUBLIC_SITE_URL` (for example, `https://your-domain.com`) to resolve Open Graph metadata with an absolute URL.
- **Mascot:** `PetMascot` accepts the `classic` and `builder` variants and the `full` or `face` crop.

## Implementation notes

- All content is static and prerendered; there are no API routes or dynamic data.
- Illustrations are local SVG and CSS, with no stock imagery.
- Entrance animations, mascot blinking, and floating elements are disabled under `prefers-reduced-motion`.
- Scroll reveals use `animation-timeline` as progressive enhancement; content remains visible in browsers without support.
- Gamification panel values (level, XP, happiness, energy, and streak) are illustrative examples, and the interface labels them as such.
