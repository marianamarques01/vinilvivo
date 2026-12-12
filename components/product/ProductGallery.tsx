"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProductImage } from "@/lib/content/products";

export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex];

  return (
    <div>
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-ink">
        <Image
          src={active.src}
          alt={active.alt}
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-contain"
          priority
        />
      </div>
      <p className="mt-3 text-sm text-ink/70 text-center">{active.caption}</p>

      {images.length > 1 && (
        <div className="mt-4 flex gap-3 justify-center" role="tablist" aria-label="Galeria de imagens do produto">
          {images.map((img, index) => (
            <button
              key={img.src}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={img.caption}
              onClick={() => setActiveIndex(index)}
              className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                index === activeIndex ? "border-gold" : "border-transparent hover:border-ink/20"
              }`}
            >
              <Image src={img.src} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
