import type { CSSProperties } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Flame,
  Heart,
  Sparkles,
  Star,
} from "lucide-react";
import { PetMascot } from "@/components/pet/PetMascot";
import { ButtonLink } from "@/components/ui/ButtonLink";

const valueProps = ["Daily habits", "A pet that grows", "Earn rewards"];

function riseStyle(delay: string): CSSProperties {
  return { "--delay": delay } as CSSProperties;
}

function floatStyle(
  rotate: string,
  delay: string,
  duration: string,
): CSSProperties {
  return {
    "--float-rotate": rotate,
    "--float-delay": delay,
    "--float-duration": duration,
  } as CSSProperties;
}

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-14 pt-6 sm:pb-16 sm:pt-8 lg:pb-28 lg:pt-16 xl:pb-32 xl:pt-20"
    >
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute -left-10 top-24 hidden h-40 w-52 opacity-35 lg:block"
      />

      <div className="site-container relative grid items-center gap-x-4 gap-y-6 sm:gap-y-7 lg:grid-cols-[1.02fr_0.98fr] lg:content-center lg:gap-x-4 lg:gap-y-0 xl:gap-x-8">
        <div className="relative z-10 text-center lg:col-start-1 lg:row-start-1 lg:text-left">
          <p
            className="hero-rise inline-flex items-center gap-2 rounded-full border border-coral-200/80 bg-coral-50 px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.17em] text-coral-700 sm:text-xs"
            style={riseStyle("0ms")}
          >
            <Sparkles
              aria-hidden="true"
              className="size-3.5 text-coral-600"
              strokeWidth={2.4}
            />
            Your habits, their happiness.
          </p>

          <h1
            id="hero-title"
            className="hero-rise mt-5 text-[1.95rem] font-semibold leading-[1.07] tracking-[-0.042em] text-ink min-[360px]:text-[2.25rem] min-[390px]:text-[2.55rem] sm:text-[3.2rem] lg:text-[3.45rem] xl:text-[4rem]"
            style={riseStyle("80ms")}
          >
            <span className="block">
              Care for
              <br className="md:hidden lg:inline" /> your habits.
            </span>
            <span className="block text-sage-700">
              Help your
              <br className="md:hidden lg:inline" /> companion{" "}
              <span className="relative inline-block">
                <svg
                  viewBox="0 0 120 14"
                  preserveAspectRatio="none"
                  className="absolute -bottom-0.5 left-0 h-2.5 w-full text-sun-300 sm:-bottom-1 sm:h-3"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M4 9 C 22 3 38 11 58 6 C 78 1 96 10 116 5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="relative">grow</span>
              </span>
              .
            </span>
          </h1>

          <p
            className="hero-rise mx-auto mt-5 max-w-xl text-pretty text-base leading-[1.75] text-ink-muted sm:text-[1.08rem] lg:mx-0"
            style={riseStyle("160ms")}
          >
            Turn your small daily habits into big adventures. Complete your
            goals, earn rewards, and help your virtual pet grow every day.
          </p>

          <div
            className="hero-rise mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start"
            style={riseStyle("240ms")}
          >
            <ButtonLink href="#how-it-works" className="w-full sm:w-auto">
              Discover how it works
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </ButtonLink>
            <ButtonLink
              href="#under-construction"
              variant="secondary"
              className="w-full sm:w-auto"
            >
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-coral-500"
              />
              The app is on its way
              <ArrowDown
                aria-hidden="true"
                className="size-4 text-ink-muted transition-transform duration-200 group-hover:translate-y-0.5"
              />
            </ButtonLink>
          </div>
        </div>

        <div
          className="hero-rise relative mx-auto w-full max-w-[35rem] sm:max-w-[27rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[37rem]"
          style={riseStyle("160ms")}
        >
          <div className="relative aspect-square w-full">
            <svg
              viewBox="0 0 600 600"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M300 28 C 428 22 552 96 562 238 C 572 376 524 512 378 548 C 234 584 74 544 42 398 C 8 250 72 88 194 44 C 230 31 262 31 300 28 Z"
                fill="#E4EEE1"
              />
              <circle cx="300" cy="316" r="196" fill="#FCF8EF" />
              <circle
                cx="300"
                cy="316"
                r="222"
                fill="none"
                stroke="#85A991"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="1 14"
                opacity="0.75"
              />

              <circle cx="94" cy="122" r="38" fill="#F6CF73" />
              <circle
                cx="94"
                cy="122"
                r="48"
                fill="none"
                stroke="#F1BE53"
                strokeWidth="2.5"
                opacity="0.55"
              />

              <path
                d="M512 128 C 509 100 527 76 556 72 C 557 102 542 126 512 128 Z"
                fill="#F1BE53"
              />
              <path
                d="M514 126 C 526 110 538 94 550 81"
                fill="none"
                stroke="#1F382D"
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.28"
              />

              <g fill="#638B73" opacity="0.45">
                <circle cx="520" cy="430" r="3.2" />
                <circle cx="536" cy="430" r="3.2" />
                <circle cx="552" cy="430" r="3.2" />
                <circle cx="568" cy="430" r="3.2" />
                <circle cx="520" cy="446" r="3.2" />
                <circle cx="536" cy="446" r="3.2" />
                <circle cx="552" cy="446" r="3.2" />
                <circle cx="568" cy="446" r="3.2" />
                <circle cx="520" cy="462" r="3.2" />
                <circle cx="536" cy="462" r="3.2" />
                <circle cx="552" cy="462" r="3.2" />
                <circle cx="568" cy="462" r="3.2" />
                <circle cx="520" cy="478" r="3.2" />
                <circle cx="536" cy="478" r="3.2" />
                <circle cx="552" cy="478" r="3.2" />
                <circle cx="568" cy="478" r="3.2" />
              </g>

              <g className="twinkle" transform="translate(76 408)">
                <path
                  d="M0 -13 C 2 -4 4 -2 13 0 C 4 2 2 4 0 13 C -2 4 -4 2 -13 0 C -4 -2 -2 -4 0 -13 Z"
                  fill="#F1BE53"
                />
              </g>
              <circle cx="64" cy="458" r="4.5" fill="#EB8A6B" opacity="0.8" />
              <circle cx="540" cy="176" r="5" fill="#EB8A6B" opacity="0.7" />
            </svg>

            <div className="absolute bottom-[5.5%] left-1/2 w-[84%] -translate-x-1/2">
              <PetMascot
                title="Pawly's virtual pet: a smiling companion with a green sprout on its head, waving hello."
                className="h-auto w-full"
              />
            </div>

            {/* Completed habit */}
            <div
              className="float-card absolute left-0 top-[-5%] z-20 w-[172px] rounded-[1.25rem] border border-ink/8 bg-paper p-3 shadow-float sm:left-[-3%] sm:top-[-1%] sm:w-[214px] sm:p-4 lg:left-[-5%] xl:left-[-6%]"
              style={floatStyle("-3.5deg", "-1.3s", "6.8s")}
            >
              <div className="flex items-start gap-2.5 sm:gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-sage-600 text-cream sm:size-9">
                  <Check
                    aria-hidden="true"
                    className="size-4"
                    strokeWidth={3}
                  />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.11em] text-sage-600">
                    Completed
                  </p>
                  <p className="mt-0.5 text-[0.82rem] font-semibold leading-snug text-ink sm:text-sm">
                    Read 10 min
                  </p>
                  <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-sun-100 px-2 py-0.5 text-[0.65rem] font-semibold text-ink sm:mt-2">
                    <Star
                      aria-hidden="true"
                      className="size-3 text-sun-600"
                      fill="currentColor"
                    />
                    +15 XP
                  </span>
                </div>
              </div>
            </div>

            {/* Streak */}
            <div
              className="float-card absolute right-0 top-[1%] z-20 sm:right-[-2%] sm:top-[6%] lg:right-[-3%]"
              style={floatStyle("3deg", "-3.1s", "7.4s")}
            >
              <div className="flex items-center gap-2 rounded-2xl border border-ink/8 bg-paper px-2.5 py-2 shadow-float sm:gap-3 sm:px-3.5 sm:py-2.5">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-coral-100 text-coral-600 sm:size-9">
                  <Flame
                    aria-hidden="true"
                    className="size-4"
                    fill="currentColor"
                    strokeWidth={2}
                  />
                </span>
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.11em] text-ink-muted">
                    Streak
                  </p>
                  <p className="text-sm font-semibold leading-tight">7 days</p>
                </div>
              </div>
            </div>

            {/* Pet status */}
            <div className="absolute inset-x-0 -bottom-[4%] z-20 flex justify-center">
              <div
                className="float-card w-full max-w-[300px] rounded-[1.35rem] border border-ink/8 bg-paper px-4 py-3.5 shadow-float sm:px-5"
                style={floatStyle("1.3deg", "-2.1s", "7.8s")}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-coral-100 text-coral-600">
                      <Heart
                        aria-hidden="true"
                        className="size-4"
                        fill="currentColor"
                        strokeWidth={2}
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                        Your companion
                      </p>
                      <p className="truncate text-[0.8rem] font-semibold leading-tight sm:text-[0.83rem]">
                        Level 4 · Thriving
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 whitespace-nowrap text-[0.66rem] font-semibold tabular-nums text-sage-700 sm:text-xs">
                    320 / 500 XP
                  </span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-sage-100">
                  <div className="h-full w-[64%] rounded-full bg-sage-500" />
                </div>
                <p className="mt-1.5 text-[0.66rem] text-ink-muted">
                  180 XP to level 5
                </p>
              </div>
            </div>
          </div>
        </div>

        <ul
          className="hero-rise flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-sm font-medium text-ink-muted sm:gap-x-7 lg:col-start-1 lg:row-start-2 lg:mt-8 lg:justify-start"
          style={riseStyle("320ms")}
        >
          {valueProps.map((item) => (
            <li key={item} className="inline-flex items-center gap-2">
              <span
                className="flex size-5 shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-700"
                aria-hidden="true"
              >
                <Check className="size-3" strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
