"use client";

import { useState } from "react";
import { useCartStore } from "@/lib/store/cart";
import { Button } from "@/components/ui/Button";
import { GuaranteeBadge } from "@/components/ui/GuaranteeBadge";
import { formatBRL, pixPrice } from "@/lib/utils/format";

export function ProductPurchaseBox({
  slug,
  ctaLabel,
  price,
  compareAtPrice,
  guarantee,
  shipping,
}: {
  slug: string;
  ctaLabel: string;
  price: number;
  compareAtPrice?: number;
  guarantee: string;
  shipping: string;
}) {
  const addItem = useCartStore((state) => state.addItem);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  function handleAdd() {
    addItem(slug, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  }

  return (
    <div className="border border-ink/10 rounded-2xl p-6 flex flex-col gap-4">
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-semibold text-ink">{formatBRL(price)}</span>
        {compareAtPrice && (
          <span className="text-base text-ink/50 line-through">{formatBRL(compareAtPrice)}</span>
        )}
      </div>
      <ul className="-mt-2 space-y-1 text-sm text-ink/70">
        <li>
          <strong className="font-semibold text-ink">{formatBRL(pixPrice(price))}</strong> no Pix (5% off) · ou até 6x no cartão
        </li>
        <li>{shipping}</li>
      </ul>

      <div className="flex items-center gap-3">
        <label htmlFor="quantity" className="text-sm font-medium">
          Quantidade
        </label>
        <div className="inline-flex items-center border border-ink/20 rounded-full">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="w-9 h-9 flex items-center justify-center text-lg"
            aria-label="Diminuir quantidade"
          >
            −
          </button>
          <span id="quantity" className="w-8 text-center text-sm" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            className="w-9 h-9 flex items-center justify-center text-lg"
            aria-label="Aumentar quantidade"
          >
            +
          </button>
        </div>
      </div>

      <Button type="button" onClick={handleAdd} className="w-full" aria-live="polite">
        {justAdded ? "Adicionado ao carrinho ✓" : ctaLabel}
      </Button>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <GuaranteeBadge text={guarantee} />
        <span className="text-xs text-ink/60">Pagamento seguro pelo checkout Yampi</span>
      </div>
    </div>
  );
}
