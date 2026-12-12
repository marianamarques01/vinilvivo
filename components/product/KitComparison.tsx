import Link from "next/link";
import Image from "next/image";
import { kits, kitComparison, type ComparisonValue } from "@/lib/content/products";
import { formatBRL, pixPrice } from "@/lib/utils/format";
import { AddToCartButton } from "@/components/product/AddToCartButton";
import { Reveal } from "@/components/ui/Reveal";

function Value({ value, dark }: { value: ComparisonValue; dark: boolean }) {
  if (value === true) {
    return (
      <span className={dark ? "text-gold-agulha" : "text-gold-deep"} aria-label="Incluso">
        ✓
      </span>
    );
  }
  if (value === false) {
    return (
      <span className={dark ? "text-cream/35" : "text-ink/30"} aria-label="Não incluso">
        —
      </span>
    );
  }
  return <span className="font-medium">{value}</span>;
}

/**
 * Os três kits lado a lado, com o Premium em destaque (fundo escuro) e
 * a mesma lista de itens em todos — a diferença de preço se lê num relance.
 */
export function KitComparison() {
  return (
    <div className="grid gap-6 lg:grid-cols-3 lg:items-stretch">
      {kits.map((kit, i) => {
        const dark = Boolean(kit.featured);
        const cover = kit.images[0];
        return (
          <Reveal
            key={kit.slug}
            delay={i * 100}
            y={20}
            className={`relative flex flex-col rounded-2xl p-6 sm:p-8 ${
              dark
                ? "bg-ink text-cream ring-1 ring-gold-agulha/50 shadow-[0_30px_60px_-30px_rgba(11,13,18,0.7)] lg:-my-4 lg:py-12"
                : "bg-cream text-ink ring-1 ring-ink/10"
            }`}
          >
            {kit.badge && (
              <span className="absolute -top-3 left-6 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-ink">
                {kit.badge}
              </span>
            )}

            <Link
              href={`/produtos/${kit.slug}`}
              className={`relative block aspect-square overflow-hidden rounded-xl ${
                dark ? "bg-ink-soft" : "bg-cream-deep/70"
              }`}
              aria-label={`Ver detalhes de ${kit.shortName}`}
            >
              <Image
                src={cover.src}
                alt={cover.alt}
                fill
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
              />
            </Link>

            <h3 className="mt-6 font-display font-medium text-2xl sm:text-3xl lg:text-2xl xl:text-[1.75rem] leading-tight lg:whitespace-nowrap">
              <Link href={`/produtos/${kit.slug}`} className="hover:underline underline-offset-4">
                {kit.shortName}
              </Link>
            </h3>
            <p className={`mt-2 text-sm leading-relaxed lg:min-h-[2.8rem] ${dark ? "text-cream/75" : "text-ink/70"}`}>
              {kit.tagline}
            </p>

            <div className="mt-6">
              <p
                className={`font-display font-medium text-4xl leading-none ${
                  dark ? "text-gold-agulha" : "text-gold-deep"
                }`}
              >
                {formatBRL(kit.price)}
              </p>
              <p className={`mt-2 text-sm leading-snug lg:min-h-[2.6rem] ${dark ? "text-cream/80" : "text-ink/75"}`}>
                <strong className="font-semibold">{formatBRL(pixPrice(kit.price))}</strong> no Pix
                (5% off) · ou até 6x no cartão
              </p>
            </div>

            <dl className={`mt-6 divide-y text-sm ${dark ? "divide-cream/10" : "divide-ink/10"}`}>
              {kitComparison.map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-4 py-2.5">
                  <dt className={dark ? "text-cream/75" : "text-ink/70"}>{row.label}</dt>
                  <dd className="text-right">
                    <Value value={row.values[kit.slug] ?? false} dark={dark} />
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto pt-8 flex flex-col gap-3">
              <AddToCartButton slug={kit.slug} label="Compre aqui" size="lg" className="w-full" />
              <Link
                href={`/produtos/${kit.slug}`}
                className={`text-center text-sm font-medium transition-colors ${
                  dark ? "text-cream/75 hover:text-gold-agulha" : "text-ink/65 hover:text-gold-deep"
                }`}
              >
                Ver detalhes do kit →
              </Link>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
