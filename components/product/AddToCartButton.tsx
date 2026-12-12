"use client";

import { useState } from "react";
import { useCartStore } from "@/lib/store/cart";
import { Button } from "@/components/ui/Button";

export function AddToCartButton({
  slug,
  label,
  quantity = 1,
  size = "md",
  className = "",
}: {
  slug: string;
  label: string;
  quantity?: number;
  size?: "lg" | "md" | "sm";
  className?: string;
}) {
  const addItem = useCartStore((state) => state.addItem);
  const [justAdded, setJustAdded] = useState(false);

  function handleClick() {
    addItem(slug, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  }

  return (
    <Button
      type="button"
      size={size}
      onClick={handleClick}
      className={className}
      aria-live="polite"
    >
      {justAdded ? (size === "sm" ? "Adicionado ✓" : "Adicionado ao carrinho ✓") : label}
    </Button>
  );
}
