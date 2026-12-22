import type { ReactNode } from "react";

type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={`${centered ? "mx-auto text-center" : ""} ${className}`}>
      <p
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.17em] ${
          tone === "dark"
            ? "border-cream/15 bg-cream/5 text-sun-300"
            : "border-sage-200 bg-paper/80 text-sage-700"
        }`}
      >
        <span
          className={`size-1.5 rounded-full ${
            tone === "dark" ? "bg-sun-300" : "bg-coral-500"
          }`}
          aria-hidden="true"
        />
        {eyebrow}
      </p>

      <h2
        id={id}
        className={`mt-5 text-balance text-[2rem] font-semibold leading-[1.12] tracking-[-0.035em] sm:text-[2.5rem] lg:text-[2.9rem] ${
          tone === "dark" ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={`mt-4 max-w-2xl text-pretty text-[0.98rem] leading-relaxed sm:text-[1.05rem] ${
            centered ? "mx-auto" : ""
          } ${tone === "dark" ? "text-sage-100/85" : "text-ink-muted"}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
