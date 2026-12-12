import Link from "next/link";
import type { ReactNode, ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "secondary-inverse" | "ghost";
type Size = "lg" | "md" | "sm";

/**
 * Cada variant é uma classe completa e fechada (cor de texto incluída) — nunca
 * sobrescreva cor de texto/borda via `className` externo, porque classes Tailwind
 * conflitantes não se mesclam pela ordem em que aparecem na string, e sim pela
 * ordem em que o Tailwind as gera, o que pode silenciosamente deixar texto
 * ilegível (ex: texto escuro sobre fundo escuro). Adicione uma variant nova
 * em vez de tentar sobrescrever cor por fora.
 */
const variantClasses: Record<Variant, string> = {
  primary:
    "bg-gold text-ink hover:bg-gold-agulha hover:-translate-y-0.5 active:translate-y-0",
  secondary: "bg-transparent border-2 border-gold-deep text-ink hover:bg-gold-deep/10",
  "secondary-inverse": "bg-transparent border-2 border-cream text-cream hover:bg-cream/10",
  ghost: "bg-transparent text-ink hover:bg-ink/5",
};

const sizeClasses: Record<Size, string> = {
  lg: "px-7 py-3.5 text-base font-semibold",
  md: "px-6 py-3 text-sm font-semibold",
  sm: "px-4 py-2 text-sm font-semibold",
};

const base =
  "group relative overflow-hidden inline-flex items-center justify-center rounded-full transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed";

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
}: {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`${base} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
}) {
  return (
    <button
      className={`${base} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
