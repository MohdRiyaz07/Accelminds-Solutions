import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

type ButtonVariant = "primary" | "secondary" | "ghost" | "light" | "outline-light" | "glass";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-600 text-white shadow-[0_8px_24px_-8px_rgb(28_24_245/0.7),inset_0_1px_0_rgb(255_255_255/0.2)] hover:bg-brand-500 focus-visible:outline-brand-600",
  secondary:
    "bg-white text-ink border border-slate-200 shadow-sm hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-brand-600",
  ghost: "text-brand-700 hover:text-brand-800 focus-visible:outline-brand-600",
  light: "bg-white text-navy-900 shadow-lg shadow-black/10 hover:bg-slate-100 focus-visible:outline-white",
  "outline-light": "border border-white/25 text-white hover:bg-white/10 focus-visible:outline-white",
  glass: "border border-white/15 bg-white/5 text-white backdrop-blur hover:bg-white/10 focus-visible:outline-white",
};

export function ButtonLink({
  href,
  variant = "primary",
  arrow = false,
  size = "md",
  className = "",
  children,
  ...rest
}: ComponentProps<typeof Link> & { variant?: ButtonVariant; arrow?: boolean; size?: "md" | "lg" }) {
  const padding = variant === "ghost" ? "px-0 py-2 text-sm" : size === "lg" ? "px-6 py-3.5 text-[15px]" : "px-5 py-3 text-sm";
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 ${padding} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4 transition group-hover:translate-x-0.5" />}
    </Link>
  );
}

/** Small pill label above headings. */
export function Eyebrow({
  children,
  tone = "dark",
  className = "",
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  const light = tone === "light";
  return (
    <p
      className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${
        light ? "border-white/15 bg-white/5 text-brand-200" : "border-brand-100 bg-brand-50 text-brand-700"
      } ${className}`}
    >
      <span aria-hidden className={`size-1.5 rounded-full ${light ? "bg-cyan-glow" : "bg-brand-600"}`} />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  action,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  tone?: "dark" | "light";
  action?: ReactNode;
}) {
  const center = align === "center";
  const light = tone === "light";
  return (
    <div
      className={`flex flex-col gap-6 ${center ? "items-center text-center" : "lg:flex-row lg:items-end lg:justify-between"}`}
    >
      <div className={`flex max-w-3xl flex-col gap-5 ${center ? "items-center" : ""}`}>
        {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
        <h2
          className={`text-[2rem] leading-[1.1] font-bold sm:text-5xl sm:leading-[1.08] ${light ? "text-white" : "text-ink"}`}
        >
          {title}
        </h2>
        {description && (
          <p className={`max-w-2xl text-lg leading-relaxed ${light ? "text-slate-300" : "text-slate-600"}`}>
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${className}`}>
      {children}
    </section>
  );
}
