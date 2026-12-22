import type { CSSProperties } from "react";
import {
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
  streaks: Flame,
  happiness: Heart,
  energy: Zap,
  levels: TrendingUp,
  rewards: Gift,
} as const;

const mechanicTones = {
  xp: "bg-sun-100 text-sun-700",
  streaks: "bg-coral-100 text-coral-700",
  happiness: "bg-coral-50 text-coral-600",
  energy: "bg-sun-100 text-sun-700",
  levels: "bg-sage-100 text-sage-700",
  rewards: "bg-sage-100 text-sage-700",
} as const;

const floatingBadgeStyle = {
  "--float-rotate": "-3deg",
  "--float-delay": "-2.4s",
  "--float-duration": "7s",
} as CSSProperties;

export function Gamification() {
  return (
    <section
      id="gamification"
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
                eyebrow="Gamification"
                title="Every habit adds up to something bigger."
                description="What you do for yourself shows up in your companion, too. These are the mechanics we're building so every small win feels special."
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
              <span className="absolute -top-3 right-6 z-10 inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-cream shadow-sm">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-sun-300"
                />
                Preview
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
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.13em] text-ink-muted">
                      Your companion
                    </p>
                    <p className="mt-0.5 text-lg font-semibold tracking-[-0.02em] text-ink">
                      Level 4 · Explorer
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
                      Experience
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
                    aria-label="Example experience"
                    aria-valuemin={0}
                    aria-valuemax={500}
                    aria-valuenow={320}
                    className="mt-3 h-2.5 overflow-hidden rounded-full bg-sage-100"
                  >
                    <div className="h-full w-[64%] rounded-full bg-sage-600" />
                  </div>
                  <p className="mt-2 text-xs text-ink-muted">
                    180 XP to level 5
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
                        Happiness
                      </span>
                      <span className="text-sm font-semibold tabular-nums text-ink">
                        85%
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label="Example happiness"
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
                        Energy
                      </span>
                      <span className="text-sm font-semibold tabular-nums text-ink">
                        70%
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label="Example energy"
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
                        7-day streak
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        One day at a time.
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
                        <Flame className="size-3" fill="currentColor" />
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
                      Planned mechanics.
                    </span>{" "}
                    Levels, energy, and the values shown here are only an
                    example of how Pawly will work.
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
                +15 XP per habit
              </span>
            </div>

            <figcaption className="sr-only">
              Illustrative pet status panel showing example values: level 4,
              320 of 500 experience points, 85% happiness, 70% energy, and a
              7-day streak. These mechanics are planned and the app is still in
              development.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
