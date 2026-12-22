import { siteConfig } from "@/lib/site";

type BrandMarkProps = {
  className?: string;
};

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="48" height="48" rx="15" fill="#385C49" />
      <g fill="#FBF6ED">
        <ellipse
          cx="13.1"
          cy="21.6"
          rx="3.3"
          ry="4.4"
          transform="rotate(-24 13.1 21.6)"
        />
        <ellipse
          cx="19.2"
          cy="15.9"
          rx="3.4"
          ry="4.6"
          transform="rotate(-8 19.2 15.9)"
        />
        <ellipse
          cx="26"
          cy="15.9"
          rx="3.4"
          ry="4.6"
          transform="rotate(8 26 15.9)"
        />
        <ellipse
          cx="32.1"
          cy="21.6"
          rx="3.3"
          ry="4.4"
          transform="rotate(24 32.1 21.6)"
        />
        <path d="M22.6 22.4c-5 0-9.1 3.8-9.1 8.1 0 3 2.3 5 5.1 5 1.4 0 2.6-.6 4-.6s2.6.6 4 .6c2.8 0 5.1-2 5.1-5 0-4.3-4.1-8.1-9.1-8.1Z" />
      </g>
      <path
        d="M36.1 12.5c.1-3.6 2.5-6.4 6.1-6.9.6 3.7-1.6 6.7-5.3 7.5-.4.1-.8-.2-.8-.6Z"
        fill="#F6CF73"
      />
      <path
        d="M37.3 12.4c1.2-2 2.9-3.3 4.6-4.2"
        fill="none"
        stroke="#385C49"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

type BrandLogoProps = {
  className?: string;
  tone?: "dark" | "light";
};

export function BrandLogo({ className = "", tone = "dark" }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <BrandMark className="size-10 shrink-0" />
      <span
        className={`text-[1.45rem] font-bold leading-none tracking-[-0.045em] ${
          tone === "light" ? "text-cream" : "text-ink"
        }`}
      >
        {siteConfig.name}
      </span>
    </span>
  );
}
