import type { ComponentPropsWithoutRef } from "react";

type ButtonLinkProps = ComponentPropsWithoutRef<"a"> & {
  variant?: "primary" | "secondary";
  size?: "md" | "sm";
};

const baseStyles =
  "group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-all duration-200 ease-out active:translate-y-0";

const variantStyles = {
  primary:
    "bg-coral-400 text-ink shadow-[0_14px_28px_-14px_rgba(200,90,62,0.8)] hover:-translate-y-0.5 hover:bg-coral-300 hover:shadow-[0_18px_32px_-14px_rgba(200,90,62,0.7)]",
  secondary:
    "border border-sage-300 bg-paper/70 text-ink hover:-translate-y-0.5 hover:border-sage-500 hover:bg-paper",
};

const sizeStyles = {
  md: "min-h-13 px-6 py-3 text-[0.95rem]",
  sm: "min-h-11 px-5 py-2.5 text-sm",
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
