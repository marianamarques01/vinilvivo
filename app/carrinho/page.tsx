"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore, getCartLinesWithProducts, getCartTotals } from "@/lib/store/cart";
import { getCheckoutProvider, type CheckoutResult } from "@/lib/checkout/provider";
import { formatBRL } from "@/lib/utils/format";
import { Container } from "@/components/ui/Container";
import { Button, ButtonLink } from "@/components/ui/Button";
import { GuaranteeBadge } from "@/components/ui/GuaranteeBadge";

export default function CarrinhoPage() {
  const lines = useCartStore((state) => state.lines);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const [checkoutResult, setCheckoutResult] = useState<CheckoutResult | null>(null);
  const [loading, setLoading] = useState(false);

  const cartLines = getCartLinesWithProducts(lines);
  const { totalItems, totalPrice } = getCartTotals(lines);

  async function handleCheckout() {
    setLoading(true);
    const provider = getCheckoutProvider();
    const result = await provider.createCheckout(lines);
    setLoading(false);

    if (result.mode === "single" && result.redirectUrls[0]) {
      window.location.href = result.redirectUrls[0];
      return;
    }
    setCheckoutResult(result);
  }

  if (cartLines.length === 0) {
    return (
      <section className="bg-cream text-ink py-24">
        <Container className="max-w-lg text-center">
          <h1 className="font-display font-semibold text-3xl mb-4">Seu carrinho está vazio</h1>
          <p className="text-ink/70 mb-8">Que tal começar pelo Kit Cuidado Premium ou pelo Kit Cuidado Completo?</p>
          <ButtonLink href="/produtos">Ver os Produtos</ButtonLink>
        </Container>
      </section>
    );
  }

  return (
    <section className="bg-cream text-ink py-16 sm:py-24">
      <Container className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <h1 className="font-display font-semibold text-3xl mb-8">Seu Carrinho</h1>
          <ul className="space-y-6">
            {cartLines.map((line) => (
              <li key={line.slug} className="flex gap-4 border-b border-ink/10 pb-6">
                <div className="relative w-24 h-24 flex-none rounded-xl overflow-hidden bg-ink">
                  <Image src={line.image} alt={line.imageAlt} fill sizes="96px" className="object-cover" />
                </div>
                <div className="flex-1">
                  <Link href={`/produtos/${line.slug}`} className="font-display font-semibold hover:text-gold-deep">
                    {line.shortName}
                  </Link>
                  <p className="text-sm text-ink/60 mt-1">{formatBRL(line.price)} / un.</p>

                  <div className="flex items-center gap-4 mt-3">
                    <div className="inline-flex items-center border border-ink/20 rounded-full">
                      <button
                        type="button"
                        onClick={() => setQuantity(line.slug, line.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center"
                        aria-label={`Diminuir quantidade de ${line.shortName}`}
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm" aria-live="polite">
                        {line.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(line.slug, line.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center"
                        aria-label={`Aumentar quantidade de ${line.shortName}`}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(line.slug)}
                      className="text-sm text-ink/60 underline hover:text-error"
                    >
                      Remover
                    </button>
                  </div>
                </div>
                <p className="font-semibold">{formatBRL(line.subtotal)}</p>
              </li>
            ))}
          </ul>
        </div>

        <aside className="bg-ink text-cream rounded-2xl p-6 h-fit">
          <h2 className="font-display font-semibold text-lg mb-4">Resumo</h2>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-cream/70">
              {totalItems} {totalItems === 1 ? "item" : "itens"}
            </span>
            <span>{formatBRL(totalPrice)}</span>
          </div>
          <div className="flex justify-between font-semibold text-lg border-t border-ink-line mt-4 pt-4 mb-6">
            <span>Total</span>
            <span className="text-gold-agulha">{formatBRL(totalPrice)}</span>
          </div>

          <Button type="button" onClick={handleCheckout} disabled={loading} className="w-full mb-3">
            {loading ? "Preparando checkout…" : "Finalizar Compra"}
          </Button>
          <GuaranteeBadge className="text-cream/70" />

          {checkoutResult && checkoutResult.mode === "multi-redirect" && (
            <div className="mt-6 border-t border-ink-line pt-4">
              <p className="text-sm text-cream/80 mb-3">{checkoutResult.note}</p>
              <ul className="space-y-2">
                {cartLines.map((line) => {
                  const url = checkoutResult.redirects.find((r) => r.slug === line.slug)?.url;
                  if (!url) return null;
                  return (
                    <li key={line.slug}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm underline text-gold-agulha hover:text-gold"
                      >
                        Finalizar {line.shortName} →
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </aside>
      </Container>
    </section>
  );
}
