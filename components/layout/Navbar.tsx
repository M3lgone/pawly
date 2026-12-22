"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { siteConfig } from "@/lib/site";

const navLinkStyles =
  "relative rounded-md py-1 text-sm font-medium text-ink/80 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-coral-500 after:transition-transform after:duration-200 hover:text-ink hover:after:scale-x-100";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-cream/90 backdrop-blur-md">
      <div className="site-container flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
        <a
          href="#inicio"
          aria-label={`${siteConfig.name}, volver al inicio`}
          className="rounded-xl"
          onClick={() => setIsOpen(false)}
        >
          <BrandLogo />
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-9 lg:flex"
        >
          {siteConfig.navigation.map((item) => (
            <a key={item.href} href={item.href} className={navLinkStyles}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href={siteConfig.primaryCta.href} size="sm">
            {siteConfig.primaryCta.label}
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-sage-200 bg-paper text-ink transition-colors hover:border-sage-400 hover:bg-sage-50 lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? (
            <X aria-hidden="true" className="size-5" />
          ) : (
            <Menu aria-hidden="true" className="size-5" />
          )}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`grid overflow-hidden border-ink/5 bg-paper transition-[grid-template-rows] duration-300 ease-out lg:hidden ${
          isOpen ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr]"
        }`}
        inert={!isOpen}
        aria-hidden={!isOpen}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Navegación móvil"
            className="site-container flex flex-col gap-1 py-4"
          >
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-2xl px-4 py-3 text-base font-medium text-ink transition-colors hover:bg-sage-50"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}

            <ButtonLink
              href={siteConfig.primaryCta.href}
              className="mt-3 w-full"
              onClick={() => setIsOpen(false)}
            >
              {siteConfig.primaryCta.label}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </ButtonLink>
          </nav>
        </div>
      </div>
    </header>
  );
}
