"use client";

import Link from "next/link";
import { useCartStore } from "@/lib/store/cart";
import { getCartTotals } from "@/lib/store/cart";

export function CartBadge() {
  const lines = useCartStore((state) => state.lines);
  const { totalItems } = getCartTotals(lines);

  return (
    <Link
      href="/carrinho"
      className="relative inline-flex items-center justify-center p-2 text-cream/85 hover:text-gold-agulha transition-colors"
      aria-label={`Carrinho, ${totalItems} ${totalItems === 1 ? "item" : "itens"}`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 6h2l1.6 9.6a2 2 0 0 0 2 1.7h7.2a2 2 0 0 0 2-1.6L20 8H7"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="10" cy="20" r="1.4" fill="currentColor" />
        <circle cx="17" cy="20" r="1.4" fill="currentColor" />
      </svg>
      {totalItems > 0 && (
        <span className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-gold-agulha text-ink text-[10px] font-bold leading-none">
          {totalItems}
        </span>
      )}
    </Link>
  );
}
