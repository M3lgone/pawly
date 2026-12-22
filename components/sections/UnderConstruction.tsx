import type { CSSProperties } from "react";
import {
  Blocks,
  Clock,
  Hammer,
  HardHat,
  Heart,
  PencilRuler,
  Sparkles,
} from "lucide-react";
import { PetMascot } from "@/components/pet/PetMascot";

const statusChipStyle = {
  "--float-rotate": "2.5deg",
  "--float-delay": "-2.2s",
  "--float-duration": "7s",
} as CSSProperties;

const stages = [
  { label: "Diseño", Icon: PencilRuler },
  { label: "Construcción", Icon: Blocks },
  { label: "Detalles", Icon: Heart },
];

export function UnderConstruction() {
  return (
    <section
      id="en-construccion"
      aria-labelledby="construction-title"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="site-container">
        <div className="reveal relative isolate overflow-hidden rounded-[2.5rem] bg-sage-900 px-5 py-12 text-cream shadow-lift sm:rounded-[3rem] sm:px-10 sm:py-16 lg:px-14 lg:py-20 xl:px-16">
          {/* Blueprint backdrop */}
          <div
            aria-hidden="true"
            className="blueprint-lines pointer-events-none absolute inset-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-1/2 hidden aspect-square w-[38rem] -translate-y-1/2 rounded-full bg-sage-800 lg:block"
          />
          <div
            aria-hidden="true"
            className="dot-grid-light pointer-events-none absolute -bottom-2 left-0 h-36 w-48 opacity-45"
          />
          <div
            aria-hidden="true"
            className="hazard-stripes absolute right-9 top-7 hidden h-3 w-28 rotate-2 rounded-full opacity-90 sm:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[46%] top-10 hidden text-sun-300/70 lg:block"
          >
            <Sparkles className="size-5" />
          </span>

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-8">
            <div>
              <p className="flex items-start gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.17em] text-sun-300 sm:items-center sm:text-xs">
                <Hammer
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0 sm:mt-0"
                />
                Estamos preparando algo especial.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2.5">
                <span className="inline-flex items-center gap-2 rounded-full bg-sun-400 px-3.5 py-1.5 text-[0.66rem] font-bold uppercase tracking-[0.15em] text-ink shadow-[0_10px_24px_-14px_rgba(0,0,0,0.65)] sm:text-xs">
                  <HardHat
                    aria-hidden="true"
                    className="size-4"
                    strokeWidth={2.3}
                  />
                  En construcción
                </span>
                <span className="text-sm font-medium text-sage-100/70">
                  Hecho a mano, poquito a poco.
                </span>
              </div>

              <h2
                id="construction-title"
                className="mt-6 max-w-xl text-balance text-[2.3rem] font-semibold leading-[1.08] tracking-[-0.038em] text-cream sm:text-[2.9rem] lg:text-[3.15rem]"
              >
                Pawly está{" "}
                <span className="text-sun-300">tomando forma.</span>
              </h2>

              <p className="mt-5 max-w-xl text-pretty text-base leading-[1.75] text-sage-100/85 sm:text-[1.06rem]">
                Estamos trabajando para crear una experiencia que haga que
                construir buenos hábitos sea mucho más divertido. Muy pronto
                podrás conocer a tu nuevo compañero.
              </p>

              <div className="mt-8 max-w-md">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-sun-200 sm:text-[0.68rem] sm:tracking-[0.15em]">
                    <span className="sm:hidden">Paso a paso</span>
                    <span className="hidden sm:inline">
                      Avanzando paso a paso
                    </span>
                  </p>
                  <p className="shrink-0 text-[0.68rem] font-medium text-sage-100/60 sm:text-xs">
                    Sin fecha todavía
                  </p>
                </div>

                <div
                  className="mt-3 h-5 rounded-full border border-cream/10 bg-cream/[0.06] p-1"
                  aria-hidden="true"
                >
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-cream/[0.06]">
                    <div className="construction-sweep h-full w-1/3 rounded-full bg-sun-400" />
                  </div>
                </div>

                <ul
                  className="mt-3 flex list-none items-center justify-between gap-2 text-[0.7rem] font-medium text-sage-100/65 sm:text-xs"
                  aria-hidden="true"
                >
                  {stages.map(({ label, Icon }) => (
                    <li key={label} className="inline-flex items-center gap-1.5">
                      <Icon className="size-3.5 text-sun-300/80" />
                      {label}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
                <span className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-sun-400 px-6 py-3 text-[0.95rem] font-semibold text-ink shadow-[0_16px_30px_-16px_rgba(0,0,0,0.65)]">
                  <Clock aria-hidden="true" className="size-4" strokeWidth={2.5} />
                  Muy pronto
                </span>
                <p className="max-w-[17rem] text-sm leading-relaxed text-sage-100/70">
                  Aún sin fecha: preferimos hacerlo bien.
                </p>
              </div>
            </div>

            {/* Taller de la mascota */}
            <div className="relative mx-auto w-full max-w-[29rem]">
              <div className="relative aspect-square w-full">
                <div
                  aria-hidden="true"
                  className="absolute inset-[3%] rounded-full border border-dashed border-cream/15"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-[10%] rounded-full border border-cream/[0.06] bg-sage-800"
                />

                {/* Hoja de plano */}
                <div
                  aria-hidden="true"
                  className="absolute left-[4%] top-[52%] w-[45%] -rotate-[7deg] rounded-2xl border border-sage-300 bg-paper p-2.5 text-sage-700 shadow-[0_24px_44px_-24px_rgba(0,0,0,0.65)] sm:left-[-3%] sm:p-3"
                >
                  <div className="blueprint-paper-lines rounded-xl border border-sage-200 p-3">
                    <div className="flex items-center justify-between gap-2 text-[0.52rem] font-bold uppercase tracking-[0.13em] text-sage-700">
                      <span>Plano 01</span>
                      <span>Compañero</span>
                    </div>
                    <svg
                      viewBox="0 0 170 96"
                      className="mt-2 h-auto w-full"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <g
                        fill="none"
                        stroke="#385C49"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle
                          cx="85"
                          cy="50"
                          r="31"
                          strokeWidth="1.4"
                          strokeDasharray="3 5"
                          opacity="0.55"
                        />
                        <ellipse
                          cx="68"
                          cy="13"
                          rx="11"
                          ry="5.5"
                          transform="rotate(-22 68 13)"
                          fill="#E4EEE1"
                          strokeWidth="1.8"
                        />
                        <ellipse
                          cx="101"
                          cy="13"
                          rx="11"
                          ry="5.5"
                          transform="rotate(18 101 13)"
                          fill="#CFDFCD"
                          strokeWidth="1.8"
                        />
                        <path d="M85 36 C 83 29 84 24 85 21" strokeWidth="2" />
                        <path
                          d="M85 31 C 102 30 109 43 110 62 C 111 79 99 86 85 86 C 71 86 59 79 60 62 C 61 43 68 30 85 31 Z"
                          fill="#FFFDF8"
                          strokeWidth="2.1"
                        />
                        <circle cx="75.5" cy="54" r="2.4" fill="#385C49" />
                        <circle cx="94.5" cy="54" r="2.4" fill="#385C49" />
                        <path d="M79 63 Q 85 69 91 63" strokeWidth="2" />
                        <path
                          d="M131 22 V 82 M126 22 H 136 M126 82 H 136"
                          strokeWidth="1.3"
                          opacity="0.65"
                        />
                        <path
                          d="M18 24 H 38 M18 24 V 20 M38 24 V 20 M24 82 H 44"
                          strokeWidth="1.3"
                          opacity="0.65"
                        />
                        <circle
                          cx="145"
                          cy="50"
                          r="6.5"
                          strokeWidth="1.3"
                          strokeDasharray="2 3"
                          opacity="0.7"
                        />
                        <path
                          d="M138.5 50 H 151.5 M145 43.5 V 56.5"
                          strokeWidth="1.3"
                          opacity="0.7"
                        />
                      </g>
                    </svg>
                  </div>
                  <span className="hazard-stripes absolute -bottom-2 right-5 h-2.5 w-14 rounded-full" />
                </div>

                <div
                  aria-hidden="true"
                  className="twinkle absolute left-[10%] top-[15%] text-sun-300"
                >
                  <Sparkles className="size-6" />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute right-[8%] top-[48%] size-2.5 rounded-full bg-coral-400"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-[12%] right-[11%] size-2 rounded-full bg-sun-300/80"
                />

                <div
                  className="float-card absolute right-[1%] top-[6%] z-20 flex items-center gap-2.5 rounded-2xl border border-cream/10 bg-sage-800 px-3.5 py-2.5 shadow-float sm:right-[2%]"
                  style={statusChipStyle}
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-sun-400 text-ink">
                    <PencilRuler
                      aria-hidden="true"
                      className="size-3.5"
                      strokeWidth={2.4}
                    />
                  </span>
                  <div>
                    <p className="text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-sage-100/60">
                      Estado
                    </p>
                    <p className="text-xs font-semibold leading-tight text-cream">
                      En plena creación
                    </p>
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-[-1%] z-10 flex justify-center">
                  <PetMascot
                    variant="builder"
                    title="Mascota virtual de Pawly con un casco de obra amarillo, sonriendo mientras la aplicación toma forma."
                    className="h-auto w-[80%]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
