import type { CSSProperties } from "react";
import { Check, Heart, Sparkles, Star } from "lucide-react";
import { PetMascot } from "@/components/pet/PetMascot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { steps } from "@/lib/content";

const habits = [
  "Leer 10 minutos",
  "Caminar 20 minutos",
  "Beber 8 vasos de agua",
];

function floatStyle(rotate: string, delay: string): CSSProperties {
  return {
    "--float-rotate": rotate,
    "--float-delay": delay,
    "--float-duration": "6.4s",
  } as CSSProperties;
}

function StepBadge({
  number,
  color = "text-sage-700",
}: {
  number: string;
  color?: string;
}) {
  return (
    <span
      className={`absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-paper px-2.5 py-1 text-[0.65rem] font-semibold shadow-sm ${color}`}
    >
      <span className="size-1.5 rounded-full bg-coral-500" aria-hidden="true" />
      Paso {number}
    </span>
  );
}

function ChooseHabitsVisual() {
  return (
    <div className="relative h-48 overflow-hidden rounded-[1.45rem] bg-sage-100">
      <div className="dot-grid absolute inset-0 opacity-35" aria-hidden="true" />

      <div className="relative mx-auto h-full w-full max-w-[21rem]">
        <StepBadge number="01" />

        <div className="absolute inset-x-5 bottom-0 top-10 rounded-t-[1.25rem] border border-b-0 border-sage-200 bg-paper px-4 pb-3 pt-3.5 shadow-[0_-12px_30px_-24px_rgba(31,56,45,0.4)]">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-ink">
              Mis hábitos de hoy
            </p>
            <span className="rounded-full bg-sage-100 px-2 py-0.5 text-[0.62rem] font-semibold text-sage-700">
              3 de 3
            </span>
          </div>
          <ul className="mt-2.5 space-y-1.5">
            {habits.map((habit) => (
              <li
                key={habit}
                className="flex h-7 items-center gap-2 rounded-lg bg-sage-50 px-2 text-[0.66rem] font-medium text-ink"
              >
                <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-sage-600 text-cream">
                  <Check
                    aria-hidden="true"
                    className="size-2.5"
                    strokeWidth={3.5}
                  />
                </span>
                <span className="truncate">{habit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function CompleteGoalsVisual() {
  return (
    <div className="relative h-48 overflow-hidden rounded-[1.45rem] bg-sun-100">
      <div className="dot-grid absolute inset-0 opacity-25" aria-hidden="true" />
      <div
        className="absolute -right-10 -top-12 size-40 rounded-full bg-sun-200/70"
        aria-hidden="true"
      />

      <div className="relative mx-auto h-full w-full max-w-[21rem]">
        <StepBadge number="02" />

        <div className="absolute inset-0 flex items-center justify-center pt-4">
          <div className="relative flex size-28 items-center justify-center rounded-full bg-paper shadow-card">
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-0 size-full -rotate-90"
              aria-hidden="true"
              focusable="false"
            >
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="#FDF0CF"
                strokeWidth="10"
              />
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="#638B73"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray="314.16"
                strokeDashoffset="78.54"
              />
            </svg>
            <span className="flex flex-col items-center">
              <Check
                aria-hidden="true"
                className="size-8 text-sage-700"
                strokeWidth={3}
              />
              <span className="mt-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                ¡Hecho!
              </span>
            </span>
          </div>
        </div>

        <div
          className="float-card absolute left-4 top-14 flex items-center gap-1 rounded-xl border border-ink/8 bg-paper px-2.5 py-1.5 shadow-float"
          style={floatStyle("-4deg", "-1.6s")}
        >
          <Star
            aria-hidden="true"
            className="size-3.5 text-sun-600"
            fill="currentColor"
          />
          <span className="text-xs font-semibold text-ink">+15 XP</span>
        </div>

        <Sparkles
          aria-hidden="true"
          className="absolute bottom-5 left-6 size-6 text-sun-600/80"
        />

        <div className="absolute bottom-4 right-4 rounded-full bg-paper px-3 py-1.5 text-[0.65rem] font-semibold text-ink shadow-sm">
          3 de 4 hábitos
        </div>
      </div>
    </div>
  );
}

function CarePetVisual() {
  return (
    <div className="relative h-48 overflow-hidden rounded-[1.45rem] bg-coral-100">
      <div className="dot-grid absolute inset-0 opacity-20" aria-hidden="true" />
      <div
        className="absolute -right-10 -top-12 size-36 rounded-full bg-coral-200/60"
        aria-hidden="true"
      />

      <div className="relative mx-auto h-full w-full max-w-[21rem]">
        <StepBadge number="03" color="text-coral-700" />

        <div
          className="float-card absolute right-4 top-12 flex items-center gap-1.5 rounded-full border border-ink/8 bg-paper px-2.5 py-1.5 text-[0.66rem] font-semibold text-coral-700 shadow-float"
          style={floatStyle("3deg", "-2.3s")}
        >
          <Heart
            aria-hidden="true"
            className="size-3.5 text-coral-500"
            fill="currentColor"
          />
          Más feliz
        </div>

        <div className="absolute inset-x-0 bottom-[-22px] flex justify-center">
          <PetMascot focus="face" className="h-auto w-40" />
        </div>

        <Sparkles
          aria-hidden="true"
          className="absolute bottom-6 left-6 size-6 text-coral-600/70"
        />
      </div>
    </div>
  );
}

const stepVisuals = {
  elige: <ChooseHabitsVisual />,
  completa: <CompleteGoalsVisual />,
  cuida: <CarePetVisual />,
} as const;

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="how-title"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="site-container">
        <div className="reveal">
          <SectionHeading
            id="how-title"
            eyebrow="Cómo funciona"
            title={
              <>
                Pequeños hábitos.{" "}
                <span className="text-sage-700">Grandes aventuras.</span>
              </>
            }
            description="Tres pasos muy sencillos para que cuidarte también sea un juego."
          />
        </div>

        <ol className="mt-12 grid list-none gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {steps.map((step) => (
            <li key={step.id} className="reveal h-full">
              <article className="group flex h-full flex-col rounded-[2rem] border border-sage-200/80 bg-paper p-3 shadow-card transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:border-sage-300 hover:shadow-lift sm:flex-row lg:flex-col">
                <div className="shrink-0 sm:w-1/2 lg:w-full">
                  {stepVisuals[step.id]}
                </div>

                <div className="flex flex-1 flex-col justify-center px-3 pb-4 pt-5 sm:px-6 sm:py-6 lg:px-3 lg:pb-5 lg:pt-5">
                  <div className="mx-auto w-full max-w-[21rem] lg:mx-0">
                    <h3 className="text-lg font-semibold tracking-[-0.025em] text-ink sm:text-[1.2rem]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[0.93rem] leading-relaxed text-ink-muted">
                      {step.description}
                    </p>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
