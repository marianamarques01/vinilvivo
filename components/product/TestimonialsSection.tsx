import Image from "next/image";
import { testimonials } from "@/lib/content/testimonials";

export function TestimonialsSection({ theme = "light" }: { theme?: "light" | "dark" }) {
  if (testimonials.length === 0) return null;
  const isDark = theme === "dark";

  return (
    <div className={`grid sm:grid-cols-3 border-t ${isDark ? "border-cream/10" : "border-ink/10"}`}>
      {testimonials.map((t, i) => (
        <figure
          key={t.name}
          className={`flex flex-col gap-6 py-10 sm:py-12 ${
            i > 0 ? `sm:border-l sm:pl-8 ${isDark ? "border-cream/10" : "border-ink/10"}` : ""
          } ${i < testimonials.length - 1 ? "sm:pr-8" : ""}`}
        >
          <span
            className={`font-display italic text-6xl leading-none ${isDark ? "text-gold-agulha" : "text-gold-deep"}`}
            aria-hidden="true"
          >
            &ldquo;
          </span>
          <blockquote
            className={`-mt-6 flex-1 font-display text-lg sm:text-xl leading-snug ${
              isDark ? "text-cream/90" : "text-ink/85"
            }`}
          >
            {t.quote}
          </blockquote>
          <figcaption className="flex items-center gap-3">
            {t.photo && (
              <Image src={t.photo} alt="" width={40} height={40} className="rounded-full object-cover" />
            )}
            <div className="text-sm">
              <p className={`font-semibold ${isDark ? "text-cream" : "text-ink"}`}>— {t.name}</p>
              <p className={`font-lab text-[11px] sm:text-xs uppercase tracking-[0.2em] mt-1 ${isDark ? "text-cream/55" : "text-ink/55"}`}>
                {t.role}
                {t.date ? ` · ${t.date}` : ""}
              </p>
              {t.verificationUrl && (
                <a href={t.verificationUrl} className="text-gold-deep underline">
                  ver avaliação original
                </a>
              )}
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
