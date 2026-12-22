import {
  BookOpen,
  ChartNoAxesColumnIncreasing,
  Check,
  Droplets,
  Flame,
  Footprints,
  Gift,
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
  tracking: "bg-sage-100 text-sage-700",
  companion: "bg-sun-300 text-ink",
  streaks: "bg-sun-100 text-sun-700",
  progress: "bg-sage-100 text-sage-700",
  goals: "bg-coral-50 text-coral-600",
} as const;

const weekDays = [
  { initial: "M", name: "Monday", done: true },
  { initial: "T", name: "Tuesday", done: true },
  { initial: "W", name: "Wednesday", done: true },
  { initial: "T", name: "Thursday", done: true },
  { initial: "F", name: "Friday", done: true, today: true },
  { initial: "S", name: "Saturday", done: false },
  { initial: "S", name: "Sunday", done: false },
];

const progressBars = [36, 52, 44, 66, 58, 82, 100];

const exampleGoals = [
  {
    label: "Read 10 min",
    Icon: BookOpen,
    tone: "border-sage-200 bg-sage-100 text-sage-700",
  },
  {
    label: "Drink water",
    Icon: Droplets,
    tone: "border-sun-200 bg-sun-100 text-sun-700",
  },
  {
    label: "Walk 20 min",
    Icon: Footprints,
    tone: "border-coral-200 bg-coral-50 text-coral-700",
  },
  {
    label: "Sleep 8 h",
    Icon: MoonStar,
    tone: "border-sage-200 bg-paper text-ink",
  },
];

const featureCardStyles =
  "reveal group flex h-full flex-col rounded-[2rem] border border-sage-200/80 bg-cream p-6 shadow-card transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:border-sage-300 hover:shadow-lift xl:p-8";

const featureTitleStyles =
  "mt-5 text-xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.3rem]";

const featureTextStyles =
  "mt-2.5 text-[0.93rem] leading-relaxed text-ink-muted";

export function Features() {
  const [tracking, companion, streaks, progress, customGoals] = features;

  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="relative bg-paper py-20 sm:py-24 lg:py-28"
    >
      <div className="site-container">
        <div className="reveal">
          <SectionHeading
            id="features-title"
            eyebrow="Features"
            title="More than just a to-do list."
            description={
              "Here's what we're building to support you every day: less guilt, more momentum, and someone who waits for you with a smile."
            }
          />
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-6">
          {/* Habit tracking */}
          <article
            className={`${featureCardStyles} sm:col-span-2 lg:col-span-7`}
          >
            <span
              className={`flex size-11 items-center justify-center rounded-2xl ${featureIconTones.tracking}`}
              aria-hidden="true"
            >
              <ListChecks className="size-5" strokeWidth={2.2} />
            </span>
            <h3 className={featureTitleStyles}>{tracking.title}</h3>
            <p className={`${featureTextStyles} max-w-xl`}>
              {tracking.description}
            </p>

            <div className="mt-auto pt-6">
              <div className="rounded-[1.5rem] border border-sage-200 bg-paper p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-ink">Your week</p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-100 px-2.5 py-1 text-xs font-semibold text-sage-700">
                    <Sparkles aria-hidden="true" className="size-3.5" />
                    5 of 7 completed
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
                        {day.done ? "completed" : "not completed"}
                        {day.today ? ", today" : ""}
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

          {/* Your virtual pet */}
          <article className="reveal group relative flex h-full min-h-[22rem] flex-col overflow-hidden rounded-[2rem] bg-sage-800 p-6 text-cream shadow-card transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lift sm:col-span-2 lg:col-span-5 xl:p-8">
            <div
              aria-hidden="true"
              className="dot-grid-light absolute -right-4 top-5 h-28 w-36 opacity-50"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -right-16 size-64 rounded-full bg-sage-700/70"
            />

            <span
              className={`relative z-10 flex size-11 items-center justify-center rounded-2xl ${featureIconTones.companion}`}
              aria-hidden="true"
            >
              <PawPrint className="size-5" strokeWidth={2.2} />
            </span>
            <h3 className="relative z-10 mt-5 max-w-[12rem] text-xl font-semibold tracking-[-0.025em] text-cream sm:max-w-xs sm:text-[1.3rem] md:max-w-sm lg:max-w-[12rem] xl:max-w-[15rem]">
              {companion.title}
            </h3>
            <p className="relative z-10 mt-2.5 max-w-[12rem] text-[0.93rem] leading-relaxed text-sage-100/85 sm:max-w-xs md:max-w-sm lg:max-w-[12rem] xl:max-w-[15rem]">
              {companion.description}
            </p>
            <span className="relative z-10 mt-6 inline-flex w-fit items-center gap-1.5 rounded-full border border-cream/15 bg-cream/10 px-3 py-1.5 text-xs font-semibold text-cream">
              <Sparkles
                aria-hidden="true"
                className="size-3.5 text-sun-300"
              />
              Grows with you
            </span>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 -right-3 z-0 w-36 select-none sm:w-44 md:right-0 md:w-56 lg:-right-2 lg:w-36 xl:-right-4 xl:w-44"
            >
              <PetMascot focus="face" className="h-auto w-full" />
            </div>
          </article>

          {/* Streaks & rewards */}
          <article className={`${featureCardStyles} lg:col-span-4`}>
            <span
              className={`flex size-11 items-center justify-center rounded-2xl ${featureIconTones.streaks}`}
              aria-hidden="true"
            >
              <Flame className="size-5" strokeWidth={2.2} />
            </span>
            <h3 className={featureTitleStyles}>{streaks.title}</h3>
            <p className={featureTextStyles}>{streaks.description}</p>

            <div className="mt-auto pt-6">
              <div className="rounded-2xl border border-sage-200 bg-paper p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold text-ink">
                    7-day streak
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-coral-700">
                    <Flame
                      aria-hidden="true"
                      className="size-3.5 text-coral-500"
                      fill="currentColor"
                    />
                    7 days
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

                <div className="mt-3 flex items-center gap-3 border-t border-sage-100 pt-3">
                  <span
                    className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-sun-100 text-sun-700"
                    aria-hidden="true"
                  >
                    <Gift className="size-4" strokeWidth={2.2} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      Unlocked
                    </p>
                    <p className="text-xs font-semibold leading-tight text-ink">
                      Cozy scarf
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-coral-100 px-2 py-0.5 text-[0.65rem] font-semibold text-coral-700">
                    New
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* Visual progress */}
          <article className={`${featureCardStyles} lg:col-span-4`}>
            <span
              className={`flex size-11 items-center justify-center rounded-2xl ${featureIconTones.progress}`}
              aria-hidden="true"
            >
              <ChartNoAxesColumnIncreasing
                className="size-5"
                strokeWidth={2.2}
              />
            </span>
            <h3 className={featureTitleStyles}>{progress.title}</h3>
            <p className={featureTextStyles}>{progress.description}</p>

            <div className="mt-auto pt-6">
              <div className="rounded-2xl border border-sage-200 bg-paper p-4">
                <div
                  role="img"
                  aria-label="Illustrative bar chart showing steady progress over the past seven weeks."
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-semibold text-ink">
                      Weekly momentum
                    </p>
                    <Sparkles
                      aria-hidden="true"
                      className="size-3.5 text-sage-600"
                    />
                  </div>
                  <div
                    className="mt-3 flex h-16 items-end gap-1.5 sm:gap-2"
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
                    className="mt-2.5 flex items-center justify-between text-[0.65rem] font-medium text-ink-muted"
                    aria-hidden="true"
                  >
                    <span>7 weeks ago</span>
                    <span className="font-semibold text-ink">Today</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Custom goals */}
          <article
            className={`${featureCardStyles} sm:col-span-2 lg:col-span-4`}
          >
            <span
              className={`flex size-11 items-center justify-center rounded-2xl ${featureIconTones.goals}`}
              aria-hidden="true"
            >
              <Target className="size-5" strokeWidth={2.2} />
            </span>
            <h3 className={featureTitleStyles}>{customGoals.title}</h3>
            <p className={featureTextStyles}>{customGoals.description}</p>

            <div className="mt-auto pt-6">
              <div className="rounded-2xl border border-sage-200 bg-paper p-4">
                <p className="text-xs font-semibold text-ink">
                  Examples of goals
                </p>
                <ul className="mt-3 grid max-w-md list-none grid-cols-2 gap-2">
                  {exampleGoals.map(({ label, Icon, tone }) => (
                    <li
                      key={label}
                      className={`inline-flex h-8 items-center justify-center gap-1.5 justify-self-start whitespace-nowrap rounded-full border px-2 text-[0.68rem] font-semibold ${tone}`}
                    >
                      <Icon
                        aria-hidden="true"
                        className="size-3.5 shrink-0"
                        strokeWidth={2.4}
                      />
                      {label}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[0.65rem] font-medium leading-relaxed text-ink-muted">
                  Mix and match at your own pace.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
