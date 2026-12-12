import Link from "next/link";
import Image from "next/image";
import { categoryLabel as getCategoryLabel, type Product } from "@/lib/content/products";
import { formatBRL, pixPrice } from "@/lib/utils/format";
import { AddToCartButton } from "@/components/product/AddToCartButton";

/**
 * Entrada de catálogo editorial — sem card: imagem inteira (object-contain),
 * tipografia de encarte e CTAs finos. Feature = faixa ampla; compact = coluna
 * na grade com hairlines.
 */
export function ShowroomTile({
  product,
  variant = "compact",
}: {
  product: Product;
  variant?: "feature" | "compact";
}) {
  const cover = product.images[0];
  const isFeature = variant === "feature";
  const categoryLabel = getCategoryLabel(product);

  if (isFeature) {
    return (
      <article className="group grid gap-10 border-t border-ink/10 pt-10 pb-4 lg:grid-cols-12 lg:gap-14 lg:items-center">
        <Link
          href={`/produtos/${product.slug}`}
          className="relative block lg:col-span-7"
          aria-label={`Ver detalhes de ${product.shortName}`}
        >
          <div className="relative aspect-[5/4] overflow-hidden bg-cream-deep/70">
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-contain object-center p-6 sm:p-10 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>
        </Link>

        <div className="flex flex-col gap-6 lg:col-span-5 lg:py-4">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-gold-deep">
                {categoryLabel}
                {product.volume ? ` · ${product.volume}` : ""}
              </p>
              {product.badge && (
                <>
                  <span className="text-ink/20" aria-hidden="true">
                    ·
                  </span>
                  <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-ink/60">
                    {product.badge}
                  </p>
                </>
              )}
            </div>

            <h3 className="font-display font-medium text-3xl sm:text-4xl leading-[1.05]">
              <Link
                href={`/produtos/${product.slug}`}
                className="transition-colors hover:text-gold-deep"
              >
                {product.shortName}
              </Link>
            </h3>

            <div className="h-px w-12 bg-gold" aria-hidden="true" />

            <p className="text-ink/70 leading-relaxed max-w-md">
              {product.shortDescription}
            </p>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="font-display font-medium text-3xl text-gold-deep leading-none">
              {formatBRL(product.price)}
            </span>
          </div>
          <p className="-mt-3 text-sm text-ink/75">
            <strong className="font-semibold">{formatBRL(pixPrice(product.price))}</strong> no Pix
            (5% off) · ou até 6x no cartão
          </p>

          {product.includes && (
            <ul className="space-y-1.5 text-sm text-ink/75">
              {product.includes.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-gold-deep" aria-hidden="true">·</span>
                  {item}
                </li>
              ))}
            </ul>
          )}

          <p className="text-[13px] text-ink/70">✓ {product.shipping}</p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <AddToCartButton
              slug={product.slug}
              label="Compre aqui"
            />
            <Link
              href={`/produtos/${product.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink/70 transition-colors hover:text-gold-deep"
            >
              Ver detalhes
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col gap-3 sm:gap-5">
      <Link
        href={`/produtos/${product.slug}`}
        className="relative block"
        aria-label={`Ver detalhes de ${product.shortName}`}
      >
        <div className="relative aspect-square overflow-hidden bg-cream-deep/70">
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(min-width: 1024px) 28vw, 50vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-3 sm:gap-4">
        <div className="space-y-1.5 sm:space-y-2">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.2em] text-gold-deep">
              {categoryLabel}
            </p>
            {product.badge && (
              <>
                <span className="text-ink/20" aria-hidden="true">
                  ·
                </span>
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.2em] text-ink/60">
                  {product.badge}
                </p>
              </>
            )}
          </div>

          <h3 className="font-display font-medium text-base sm:text-xl leading-tight">
            <Link
              href={`/produtos/${product.slug}`}
              className="transition-colors hover:text-gold-deep"
            >
              {product.shortName}
            </Link>
          </h3>

          <p className="hidden sm:block text-sm text-ink/60 leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-auto space-y-2 sm:space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="font-display font-medium text-xl sm:text-2xl text-gold-deep leading-none">
              {formatBRL(product.price)}
            </span>
          </div>
          <p className="text-xs sm:text-[13px] text-ink/75 leading-snug">
            <strong className="font-semibold">{formatBRL(pixPrice(product.price))}</strong> no Pix
            <span className="hidden sm:inline"> · até 6x no cartão</span>
          </p>
          <p className="text-xs sm:text-[13px] text-ink/70 leading-snug">
            ✓ <span className="sm:hidden">Frete grátis</span>
            <span className="hidden sm:inline">{product.shipping}</span>
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 sm:pt-0">
            <AddToCartButton
              slug={product.slug}
              label="Compre aqui"
              className="w-full sm:w-auto"
            />
            <Link
              href={`/produtos/${product.slug}`}
              className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-ink/65 transition-colors hover:text-gold-deep"
            >
              Detalhes
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
