import {
  BookOpen,
  ChartNoAxesColumnIncreasing,
  Check,
  Droplets,
  Flame,
  Footprints,
  ListChecks,
  MoonStar,
  PawPrint,
  Sparkles,
  Target,
} from "lucide-react";
import { PetMascot } from "@/components/pet/PetMascot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { features } from "@/lib/content";

const featureIconTones = {
  seguimiento: "bg-sage-100 text-sage-700",
  mascota: "bg-sun-300 text-ink",
  rachas: "bg-sun-100 text-sun-700",
  progreso: "bg-sage-100 text-sage-700",
  objetivos: "bg-coral-50 text-coral-600",
} as const;

const weekDays = [
  { initial: "L", name: "Lunes", done: true },
  { initial: "M", name: "Martes", done: true },
  { initial: "X", name: "Miércoles", done: true },
  { initial: "J", name: "Jueves", done: true },
  { initial: "V", name: "Viernes", done: true, today: true },
  { initial: "S", name: "Sábado", done: false },
  { initial: "D", name: "Domingo", done: false },
];

const progressBars = [36, 52, 44, 66, 58, 82, 100];

const exampleGoals = [
  {
    label: "Leer 10 min",
    Icon: BookOpen,
    tone: "border-sage-200 bg-sage-100 text-sage-700",
  },
  {
    label: "Beber agua",
    Icon: Droplets,
    tone: "border-sun-200 bg-sun-100 text-sun-700",
  },
  {
    label: "Caminar",
    Icon: Footprints,
    tone: "border-coral-200 bg-coral-50 text-coral-700",
  },
  {
    label: "Dormir 8 h",
    Icon: MoonStar,
    tone: "border-sage-200 bg-paper text-ink",
  },
];

const featureCardStyles =
  "reveal group flex h-full flex-col rounded-[2rem] border border-sage-200/80 bg-cream p-6 shadow-card transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:border-sage-300 hover:shadow-lift sm:p-8";

const featureTitleStyles =
  "mt-5 text-xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.3rem]";

const featureTextStyles =
  "mt-2.5 text-[0.93rem] leading-relaxed text-ink-muted";

export function Features() {
  const [tracking, companion, streaks, progress, customGoals] = features;

  return (
    <section
      id="caracteristicas"
      aria-labelledby="features-title"
      className="relative bg-paper py-20 sm:py-24 lg:py-28"
    >
      <div className="site-container">
        <div className="reveal">
          <SectionHeading
            id="features-title"
            eyebrow="Características"
            title="Mucho más que una lista de tareas."
            description="Esto es todo lo que estamos preparando para acompañarte en tu día a día: menos culpa, más ganas y alguien que te espera con una sonrisa."
          />
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-6">
          {/* Seguimiento de hábitos */}
          <article
            className={`${featureCardStyles} sm:col-span-2 lg:col-span-7`}
          >
            <span
              className={`flex size-11 items-center justify-center rounded-2xl ${featureIconTones.seguimiento}`}
              aria-hidden="true"
            >
              <ListChecks className="size-5" strokeWidth={2.2} />
            </span>
            <h3 className={featureTitleStyles}>{tracking.title}</h3>
            <p className={`${featureTextStyles} max-w-xl`}>
              {tracking.description}
            </p>

            <div className="mt-auto pt-7">
              <div className="rounded-[1.5rem] border border-sage-200 bg-paper p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-ink">Tu semana</p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-100 px-2.5 py-1 text-xs font-semibold text-sage-700">
                    <Sparkles aria-hidden="true" className="size-3.5" />
                    5 de 7 completados
                  </span>
                </div>

                <ul className="mt-4 grid list-none grid-cols-7 gap-1.5 sm:gap-3">
                  {weekDays.map((day) => (
                    <li
                      key={day.name}
                      className="flex flex-col items-center gap-1.5"
                    >
                      <span className="sr-only">
                        {day.name}:{" "}
                        {day.done ? "completado" : "pendiente"}
                        {day.today ? ", hoy" : ""}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex aspect-square w-full max-w-11 items-center justify-center rounded-2xl border ${
                          day.done
                            ? "border-sage-600 bg-sage-600 text-cream"
                            : "border-dashed border-sage-300 bg-sage-50 text-sage-400"
                        } ${
                          day.today
                            ? "ring-4 ring-sun-300/70 ring-offset-2 ring-offset-paper"
                            : ""
                        }`}
                      >
                        {day.done ? (
                          <Check className="size-4" strokeWidth={3} />
                        ) : (
                          <span className="size-1.5 rounded-full bg-sage-300" />
                        )}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`text-[0.66rem] font-semibold ${
                          day.today ? "text-ink" : "text-ink-muted"
                        }`}
                      >
                        {day.initial}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          {/* Tu mascota virtual */}
          <article className="reveal group relative flex h-full min-h-[22rem] flex-col overflow-hidden rounded-[2rem] bg-sage-800 p-6 text-cream shadow-card transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lift sm:col-span-2 sm:p-8 lg:col-span-5">
            <div
              aria-hidden="true"
              className="dot-grid-light absolute -right-4 top-5 h-28 w-36 opacity-50"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -right-16 size-64 rounded-full bg-sage-700/70"
            />

            <span
              className={`relative flex size-11 items-center justify-center rounded-2xl ${featureIconTones.mascota}`}
              aria-hidden="true"
            >
              <PawPrint className="size-5" strokeWidth={2.2} />
            </span>
            <h3 className="relative mt-5 max-w-[12rem] text-xl font-semibold tracking-[-0.025em] text-cream sm:text-[1.3rem] md:max-w-sm lg:max-w-[12rem] xl:max-w-[15rem]">
              {companion.title}
            </h3>
            <p className="relative mt-2.5 max-w-[12rem] text-[0.93rem] leading-relaxed text-sage-100/85 md:max-w-sm lg:max-w-[12rem] xl:max-w-[15rem]">
              {companion.description}
            </p>
            <span className="relative mt-6 inline-flex w-fit items-center gap-1.5 rounded-full border border-cream/15 bg-cream/10 px-3 py-1.5 text-xs font-semibold text-cream">
              <Sparkles
                aria-hidden="true"
                className="size-3.5 text-sun-300"
              />
              Crece contigo
            </span>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-8 -right-3 w-36 select-none md:right-0 md:w-56 lg:-right-3 lg:w-36 xl:-right-5 xl:w-44"
            >
              <PetMascot focus="face" className="h-auto w-full" />
            </div>
          </article>

          {/* Rachas y recompensas */}
          <article className={`${featureCardStyles} lg:col-span-4`}>
            <span
              className={`flex size-11 items-center justify-center rounded-2xl ${featureIconTones.rachas}`}
              aria-hidden="true"
            >
              <Flame className="size-5" strokeWidth={2.2} />
            </span>
            <h3 className={featureTitleStyles}>{streaks.title}</h3>
            <p className={featureTextStyles}>{streaks.description}</p>

            <div className="mt-auto pt-7">
              <div className="rounded-2xl border border-sage-200 bg-paper p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold text-ink">
                    Racha actual
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-coral-700">
                    <Flame
                      aria-hidden="true"
                      className="size-3.5 text-coral-500"
                      fill="currentColor"
                    />
                    7 días
                  </span>
                </div>
                <div
                  className="mt-3 grid grid-cols-7 gap-1.5"
                  aria-hidden="true"
                >
                  {Array.from({ length: 7 }).map((_, index) => (
                    <span
                      key={index}
                      className="flex h-8 items-center justify-center rounded-lg bg-coral-100 text-coral-600"
                    >
                      <Flame className="size-3.5" fill="currentColor" />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* Progreso visual */}
          <article className={`${featureCardStyles} lg:col-span-4`}>
            <span
              className={`flex size-11 items-center justify-center rounded-2xl ${featureIconTones.progreso}`}
              aria-hidden="true"
            >
              <ChartNoAxesColumnIncreasing
                className="size-5"
                strokeWidth={2.2}
              />
            </span>
            <h3 className={featureTitleStyles}>{progress.title}</h3>
            <p className={featureTextStyles}>{progress.description}</p>

            <div className="mt-auto pt-7">
              <div className="rounded-2xl border border-sage-200 bg-paper p-4">
                <div
                  role="img"
                  aria-label="Gráfica ilustrativa que muestra una evolución creciente a lo largo de siete semanas."
                >
                  <div
                    className="flex h-24 items-end gap-1.5 sm:gap-2"
                    aria-hidden="true"
                  >
                    {progressBars.map((height, index) => (
                      <div
                        key={index}
                        className="flex h-full flex-1 items-end"
                      >
                        <div
                          className={`w-full rounded-md ${
                            index === progressBars.length - 1
                              ? "bg-coral-400"
                              : "bg-sage-300"
                          }`}
                          style={{ height: `${height}%` }}
                        />
                      </div>
                    ))}
                  </div>
                  <div
                    className="mt-2.5 flex items-center justify-between text-[0.6rem] font-medium text-ink-muted"
                    aria-hidden="true"
                  >
                    <span>Hace 7 semanas</span>
                    <span className="font-semibold text-ink">Hoy</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Objetivos personalizados */}
          <article
            className={`${featureCardStyles} sm:col-span-2 lg:col-span-4`}
          >
            <span
              className={`flex size-11 items-center justify-center rounded-2xl ${featureIconTones.objetivos}`}
              aria-hidden="true"
            >
              <Target className="size-5" strokeWidth={2.2} />
            </span>
            <h3 className={featureTitleStyles}>{customGoals.title}</h3>
            <p className={featureTextStyles}>{customGoals.description}</p>

            <div className="mt-auto pt-7">
              <div className="rounded-2xl border border-sage-200 bg-paper p-4">
                <p className="text-xs font-semibold text-ink">
                  Ejemplos de objetivos
                </p>
                <ul className="mt-3 flex list-none flex-wrap gap-2">
                  {exampleGoals.map(({ label, Icon, tone }) => (
                    <li
                      key={label}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${tone}`}
                    >
                      <Icon
                        aria-hidden="true"
                        className="size-3.5"
                        strokeWidth={2.4}
                      />
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
