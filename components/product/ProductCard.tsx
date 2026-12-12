import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/content/products";
import { formatBRL } from "@/lib/utils/format";
import { AddToCartButton } from "@/components/product/AddToCartButton";
import { GuaranteeBadge } from "@/components/ui/GuaranteeBadge";

export function ProductCard({ product }: { product: Product }) {
  const cover = product.images[0];

  return (
    <div className="flex flex-col bg-ink text-cream rounded-2xl overflow-hidden border border-ink-line">
      <Link href={`/produtos/${product.slug}`} className="block aspect-square relative bg-ink">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(min-width: 768px) 25vw, 50vw"
          className="object-cover"
        />
      </Link>
      <div className="flex flex-col flex-1 p-5 gap-3">
        <div>
          <Link href={`/produtos/${product.slug}`} className="font-display font-semibold text-lg hover:text-gold-agulha transition-colors">
            {product.shortName}
          </Link>
          <p className="text-sm text-cream/70 mt-1">{product.shortDescription}</p>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-xl font-semibold text-gold-agulha">{formatBRL(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-sm text-cream/50 line-through">{formatBRL(product.compareAtPrice)}</span>
          )}
        </div>

        <div className="mt-auto flex flex-col gap-2">
          <AddToCartButton slug={product.slug} label={product.ctaLabel} className="w-full" />
          <div className="flex items-center justify-between">
            <Link href={`/produtos/${product.slug}`} className="text-xs text-cream/70 hover:text-gold-agulha transition-colors underline">
              Ver detalhes
            </Link>
            <GuaranteeBadge className="text-cream/70" />
          </div>
        </div>
      </div>
    </div>
  );
}
