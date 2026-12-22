import type { CSSProperties } from "react";
import {
  Check,
  Flame,
  Gift,
  Heart,
  Sparkles,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react";
import { PetMascot } from "@/components/pet/PetMascot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { mechanics } from "@/lib/content";

const mechanicIcons = {
  xp: Star,
  rachas: Flame,
  felicidad: Heart,
  energia: Zap,
  niveles: TrendingUp,
  recompensas: Gift,
} as const;

const mechanicTones = {
  xp: "bg-sun-100 text-sun-700",
  rachas: "bg-coral-100 text-coral-700",
  felicidad: "bg-coral-50 text-coral-600",
  energia: "bg-sun-100 text-sun-700",
  niveles: "bg-sage-100 text-sage-700",
  recompensas: "bg-sage-100 text-sage-700",
} as const;

const floatingBadgeStyle = {
  "--float-rotate": "-3deg",
  "--float-delay": "-2.4s",
  "--float-duration": "7s",
} as CSSProperties;

export function Gamification() {
  return (
    <section
      id="gamificacion"
      aria-labelledby="gamification-title"
      className="relative border-y border-sage-100 bg-sage-50 py-20 sm:py-24 lg:py-28"
    >
      <div className="site-container">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 xl:gap-16">
          <div>
            <div className="reveal">
              <SectionHeading
                id="gamification-title"
                align="left"
                eyebrow="Gamificación"
                title="Cada hábito cuenta para algo más."
                description="Lo que haces por ti también se nota en tu compañero. Estas son las mecánicas que estamos construyendo para que cada pequeño logro se sienta especial."
              />
            </div>

            <div className="reveal mt-9 grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-1 lg:gap-x-7 xl:grid-cols-2">
              {mechanics.map((mechanic) => {
                const Icon = mechanicIcons[mechanic.id];

                return (
                  <div key={mechanic.id} className="flex gap-3.5">
                    <span
                      className={`flex size-11 shrink-0 items-center justify-center rounded-2xl ${mechanicTones[mechanic.id]}`}
                      aria-hidden="true"
                    >
                      <Icon className="size-5" strokeWidth={2.2} />
                    </span>
                    <div>
                      <h3 className="text-[0.98rem] font-semibold tracking-[-0.015em] text-ink">
                        {mechanic.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                        {mechanic.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <figure className="reveal relative isolate mx-auto w-full max-w-[35rem]">
            <div
              aria-hidden="true"
              className="absolute -right-2 -top-8 size-40 rounded-full bg-sun-200/70 sm:-right-6"
            />
            <div
              aria-hidden="true"
              className="dot-grid absolute -bottom-7 -left-2 h-32 w-36 opacity-50"
            />

            <div className="relative rounded-[2.1rem] border border-sage-200 bg-paper p-3 shadow-lift sm:p-4">
              <span className="absolute -top-3 right-6 z-10 inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.15em] text-cream shadow-sm">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-sun-300"
                />
                Vista previa
              </span>

              <div className="rounded-[1.65rem] bg-sage-50 p-4 sm:p-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-sage-200 bg-sage-100">
                    <PetMascot
                      focus="face"
                      className="h-auto w-[5.25rem] shrink-0 translate-y-1.5"
                    />
                  </div>
                  <div>
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.15em] text-ink-muted">
                      Tu compañero
                    </p>
                    <p className="mt-0.5 text-lg font-semibold tracking-[-0.02em] text-ink">
                      Nivel 4 · Explorador
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-sage-200/80 bg-paper p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                      <Star
                        aria-hidden="true"
                        className="size-4 text-sun-500"
                        fill="currentColor"
                      />
                      Experiencia
                    </span>
                    <span className="text-sm font-semibold tabular-nums text-ink">
                      320{" "}
                      <span className="font-medium text-ink-muted">
                        / 500 XP
                      </span>
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="Experiencia de ejemplo"
                    aria-valuemin={0}
                    aria-valuemax={500}
                    aria-valuenow={320}
                    className="mt-3 h-2.5 overflow-hidden rounded-full bg-sage-100"
                  >
                    <div className="h-full w-[64%] rounded-full bg-sage-600" />
                  </div>
                  <p className="mt-2 text-xs text-ink-muted">
                    A 180 XP para subir al nivel 5
                  </p>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-sage-200/80 bg-paper p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                        <Heart
                          aria-hidden="true"
                          className="size-4 text-coral-500"
                          fill="currentColor"
                        />
                        Felicidad
                      </span>
                      <span className="text-sm font-semibold tabular-nums text-ink">
                        85%
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label="Felicidad de ejemplo"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={85}
                      className="mt-3 h-2 overflow-hidden rounded-full bg-coral-100"
                    >
                      <div className="h-full w-[85%] rounded-full bg-coral-600" />
                    </div>
                  </div>

                  <div className="rounded-2xl border border-sage-200/80 bg-paper p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                        <Zap
                          aria-hidden="true"
                          className="size-4 text-sun-600"
                          fill="currentColor"
                        />
                        Energía
                      </span>
                      <span className="text-sm font-semibold tabular-nums text-ink">
                        70%
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label="Energía de ejemplo"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={70}
                      className="mt-3 h-2 overflow-hidden rounded-full bg-sun-100"
                    >
                      <div className="h-full w-[70%] rounded-full bg-sun-600" />
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-col gap-3 rounded-2xl border border-sage-200/80 bg-paper p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-coral-100 text-coral-600">
                      <Flame
                        aria-hidden="true"
                        className="size-4"
                        fill="currentColor"
                      />
                    </span>
                    <div>
                      <p className="text-sm font-semibold leading-tight text-ink">
                        Racha de 7 días
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        Un día más, un pasito más.
                      </p>
                    </div>
                  </div>
                  <div
                    className="flex shrink-0 items-center gap-1"
                    aria-hidden="true"
                  >
                    {Array.from({ length: 7 }).map((_, index) => (
                      <span
                        key={index}
                        className="flex size-5 items-center justify-center rounded-md bg-coral-100 text-coral-600"
                      >
                        <Check className="size-3" strokeWidth={3.2} />
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-sage-100/80 px-3.5 py-3 text-xs leading-relaxed text-sage-800">
                  <Sparkles
                    aria-hidden="true"
                    className="mt-0.5 size-3.5 shrink-0 text-sage-700"
                  />
                  <p>
                    <span className="font-semibold">
                      Mecánicas planificadas.
                    </span>{" "}
                    Los niveles, la energía y los valores mostrados son solo un
                    ejemplo de cómo funcionará Pawly.
                  </p>
                </div>
              </div>
            </div>

            <div
              className="float-card absolute -bottom-5 -left-2 z-20 hidden items-center gap-2 rounded-2xl border border-ink/8 bg-paper px-3.5 py-2.5 shadow-float sm:flex lg:-left-6"
              style={floatingBadgeStyle}
            >
              <span className="flex size-7 items-center justify-center rounded-full bg-sun-100 text-sun-700">
                <Sparkles aria-hidden="true" className="size-3.5" />
              </span>
              <span className="text-xs font-semibold text-ink">
                +15 XP por hábito
              </span>
            </div>

            <figcaption className="sr-only">
              Panel ilustrativo del estado de la mascota. Muestra valores de
              ejemplo: nivel 4, 320 de 500 puntos de experiencia, 85% de
              felicidad, 70% de energía y una racha de 7 días. Estas mecánicas
              están planificadas y la aplicación sigue en desarrollo.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
