import { PawPrint } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-ink/8 bg-cream">
      <div
        aria-hidden="true"
        className="footer-dots pointer-events-none absolute right-0 top-0 hidden h-36 w-48 sm:block"
      />

      <div className="site-container relative py-10 sm:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-10">
          <div className="max-w-sm">
            <a
              href="#home"
              aria-label={`${siteConfig.name} home`}
              className="inline-flex rounded-xl"
            >
              <BrandLogo />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              We turn your small daily habits into big adventures alongside your
              virtual pet. Soon, you&apos;ll get to see what we&apos;ve been
              building.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid w-full max-w-xs grid-cols-2 gap-x-6 gap-y-3 md:w-auto md:min-w-[17rem] md:shrink-0 lg:flex lg:max-w-none lg:gap-x-8 lg:pt-2"
          >
            {siteConfig.footerNavigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="justify-self-start rounded-md text-sm font-medium text-ink/75 underline-offset-4 transition-colors hover:text-ink hover:underline hover:decoration-coral-500 hover:decoration-2"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-ink/8 pt-6 text-xs leading-relaxed text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {siteConfig.name}. All rights reserved.
          </p>
          <p className="inline-flex items-start gap-2 sm:items-center">
            <PawPrint
              aria-hidden="true"
              className="mt-px size-4 shrink-0 text-coral-500 sm:mt-0"
            />
            Made with care for your small daily wins.
          </p>
        </div>
      </div>
    </footer>
  );
}
