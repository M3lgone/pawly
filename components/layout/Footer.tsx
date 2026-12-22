import { BrandLogo } from "@/components/brand/BrandLogo";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-ink/8 bg-cream">
      <div className="site-container py-10 sm:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a
              href="#inicio"
              aria-label={`${siteConfig.name}, volver al inicio`}
              className="inline-flex rounded-xl"
            >
              <BrandLogo />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Convertimos tus pequeños hábitos diarios en grandes aventuras
              junto a tu mascota virtual. Muy pronto podrás conocer a Pawly por
              dentro.
            </p>
          </div>

          <nav
            aria-label="Navegación del pie de página"
            className="flex flex-wrap gap-x-7 gap-y-3 md:justify-end md:pt-2"
          >
            {siteConfig.footerNavigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md text-sm font-medium text-ink/75 underline-offset-4 transition-colors hover:text-ink hover:underline hover:decoration-coral-500 hover:decoration-2"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-ink/8 pt-6 text-xs leading-relaxed text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {siteConfig.name}. Todos los derechos reservados.</p>
          <p className="inline-flex items-start gap-2 sm:items-center">
            <span
              className="mt-1.5 size-1.5 shrink-0 rounded-full bg-coral-500 sm:mt-0"
              aria-hidden="true"
            />
            Hecho con cariño para tus pequeños grandes hábitos.
          </p>
        </div>
      </div>
    </footer>
  );
}
