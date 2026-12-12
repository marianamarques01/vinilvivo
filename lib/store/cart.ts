"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { products } from "@/lib/content/products";

export type CartLine = {
  slug: string;
  quantity: number;
};

export type CartLineWithProduct = CartLine & {
  name: string;
  shortName: string;
  price: number;
  image: string;
  imageAlt: string;
  subtotal: number;
};

type CartState = {
  lines: CartLine[];
  addItem: (slug: string, quantity?: number) => void;
  removeItem: (slug: string) => void;
  setQuantity: (slug: string, quantity: number) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      addItem: (slug, quantity = 1) =>
        set((state) => {
          const existing = state.lines.find((l) => l.slug === slug);
          if (existing) {
            return {
              lines: state.lines.map((l) =>
                l.slug === slug ? { ...l, quantity: l.quantity + quantity } : l
              ),
            };
          }
          return { lines: [...state.lines, { slug, quantity }] };
        }),
      removeItem: (slug) =>
        set((state) => ({ lines: state.lines.filter((l) => l.slug !== slug) })),
      setQuantity: (slug, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return { lines: state.lines.filter((l) => l.slug !== slug) };
          }
          return {
            lines: state.lines.map((l) => (l.slug === slug ? { ...l, quantity } : l)),
          };
        }),
      clear: () => set({ lines: [] }),
    }),
    { name: "vinilvivo-cart" }
  )
);

export function getCartLinesWithProducts(lines: CartLine[]): CartLineWithProduct[] {
  return lines
    .map((line) => {
      const product = products.find((p) => p.slug === line.slug);
      if (!product) return null;
      return {
        ...line,
        name: product.name,
        shortName: product.shortName,
        price: product.price,
        image: product.images[0]?.src ?? "",
        imageAlt: product.images[0]?.alt ?? "",
        subtotal: product.price * line.quantity,
      };
    })
    .filter((l): l is CartLineWithProduct => l !== null);
}

export function getCartTotals(lines: CartLine[]) {
  const withProducts = getCartLinesWithProducts(lines);
  const totalItems = withProducts.reduce((sum, l) => sum + l.quantity, 0);
  const totalPrice = withProducts.reduce((sum, l) => sum + l.subtotal, 0);
  return { totalItems, totalPrice };
}
