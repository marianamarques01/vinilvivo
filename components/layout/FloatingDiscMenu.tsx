"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/content/site";
import { getCartTotals, useCartStore } from "@/lib/store/cart";

/**
 * Disco flutuante (favicon girando) que abre um menu de atalhos em leque:
 * WhatsApp, Instagram, Carrinho e Voltar ao topo. Fecha com Esc, clique fora
 * ou ao escolher um atalho.
 */
function Disc({ fast = false }: { fast?: boolean }) {
  return (
      <svg
        className="h-8 w-8 sm:h-9 sm:w-9 animate-spin-slow"
        style={fast ? { animationDuration: "1.6s" } : undefined}
        viewBox="0 0 171 177"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        >
        <path d="M75.391 0.786997C94.1035 -2.42829 117.639 4.54013 132.939 15.6473C152.484 30.0164 165.578 51.5158 169.373 75.4805C172.996 99.4105 166.883 123.795 152.401 143.185C138.308 161.941 119.221 172.913 96.1585 176.303C75.016 179.04 53.6335 173.549 36.4285 160.966C17.6335 147.384 4.58348 125.184 0.998481 102.327C-2.54152 78.656 3.41345 54.5444 17.5584 35.2407C32.0709 15.6001 51.211 4.4854 75.391 0.786997Z" fill="#191B18"/>
        <path d="M80.3411 62.6597C94.7111 60.2637 108.324 69.896 110.851 84.2448C113.371 98.5935 103.869 112.298 89.5436 114.953C75.0386 117.641 61.1261 107.984 58.5686 93.4503C56.0111 78.9177 65.7911 65.0866 80.3411 62.6597Z" fill="#FDC90F"/>
        <path d="M83.0636 84.9201C85.3436 84.0229 87.9161 85.1361 88.8236 87.4107C89.7311 89.686 88.6286 92.2652 86.3561 93.1804C84.0686 94.1001 81.4735 92.9898 80.566 90.7025C79.651 88.4152 80.7761 85.8226 83.0636 84.9201Z" fill="#191B18"/>
        <path d="M157.748 82.5966C157.201 79.3573 156.683 75.8757 155.896 72.7617C146.213 34.4828 109.891 7.44174 70.1185 14.6593C68.3485 14.9803 67.5609 15.2414 65.7534 15.1439C72.1809 10.6608 91.5985 11.4417 98.9185 12.8625C134.603 19.7912 157.096 50.2006 159.308 85.3925L158.783 86.8179C158.153 85.6341 157.988 83.9627 157.748 82.5966Z" fill="#FDC90F"/>
        <path d="M94.4937 164.868C90.3312 165.285 86.6187 165.583 82.4187 165.496C63.7212 165.191 45.9237 157.428 32.9712 143.932C23.1612 133.656 11.2812 111.817 11.5737 97.2493C14.2212 107.671 16.7787 116.915 22.5612 126.171C38.7462 152.067 64.5311 165.515 94.6211 163.226L94.4937 164.868Z" fill="#FDC90F"/>
        <path d="M23.3936 97.8906C24.4736 100.479 24.9986 104.147 26.0636 107.011C38.4161 140.367 63.1436 153.923 97.4936 150.953C96.0011 151.676 92.9486 152.181 91.2686 152.4C55.5461 157.043 28.2386 131.935 23.3936 97.8906Z" fill="#FDC90F"/>
        <path d="M92.356 24.2571C108.076 25.8775 122.506 33.6628 132.496 45.9081C140.731 55.9425 147.053 70.4181 146.318 83.6018C145.111 79.1555 145.456 76.3138 144.091 71.5553C139.313 55.4332 128.551 41.7521 114.001 33.3208C106.861 29.155 101.063 27.4206 93.0834 25.8684L92.356 24.2571Z" fill="#FDC90F"/>
        <path d="M35.416 98.6882C36.301 99.9928 37.5761 104.011 38.2736 105.829C40.7936 112.567 44.6935 118.702 49.726 123.839C62.0785 136.421 74.2435 138.738 90.9235 139.01C89.5435 139.572 89.1535 139.677 87.6685 139.868C75.631 141.362 63.5036 137.936 54.0236 130.366C44.3561 122.762 36.841 111.05 35.416 98.6882Z" fill="#FDC90F"/>
        <path d="M92.0938 37.0522C107.889 40.7777 117.939 46.2188 127.081 60.3267C130.554 65.695 133.336 73.043 133.164 79.5179C126.444 58.7865 114.856 43.3035 92.2738 38.6749L92.0938 37.0522Z" fill="#FDC90F"/>
        <path d="M48.3159 101.53C50.0934 103 52.3584 108.51 54.0609 110.859C63.4059 123.768 73.0959 124.946 86.8584 127.686C78.8559 128.277 72.5634 127.467 65.4009 123.45C56.9934 118.735 50.8359 110.834 48.3159 101.53Z" fill="#FDC90F"/>
        <path d="M157.749 82.5967C157.989 83.9628 158.154 85.6342 158.784 86.818L159.309 85.3926C161.191 98.7931 155.124 116.423 148.914 128.328L148.531 127.029C156.646 108.897 157.471 102.116 157.749 82.5967Z" fill="#FDC90F"/>
        <path d="M92.4907 49.7439C103.088 53.089 111.098 56.6771 116.648 66.8901L115.306 67.5067C109.073 58.0544 99.9908 53.2277 89.3633 50.5518L92.4907 49.7439Z" fill="#FDC90F"/>
        <path d="M74.2734 25.0846C79.9809 24.1792 86.6634 22.8784 92.3559 24.2572L93.0834 25.8686C88.5834 25.1934 79.1559 25.1957 74.2734 25.0846Z" fill="#FDC90F"/>
        <path d="M116.649 66.8901C119.056 70.6636 121.786 77.4685 121.831 81.9711L121.314 81.9126C119.394 76.8466 118.006 72.1804 115.306 67.5068L116.649 66.8901Z" fill="#FDC90F"/>
        <path d="M76.4409 37.9885C82.7259 36.4866 85.7184 36.1723 92.0934 37.0523L92.2735 38.675C87.661 38.0148 81.2259 38.08 76.4409 37.9885Z" fill="#FDC90F"/>
        <path d="M89.3638 50.5519C87.4063 50.7057 81.6388 51.0943 80.0713 50.0696C84.0988 48.5947 88.3362 49.1364 92.4912 49.744L89.3638 50.5519Z" fill="#FDC90F"/>
        <path d="M141.226 138.108C143.634 134.222 145.936 130.789 136.666 143.276L136.456 142.453C138.271 140.236 138.901 139.814 141.226 138.108L143.236 137.6Z" fill="#FDC90F"/>
      </svg>
  );
}

type Shortcut = {
  label: string;
  icon: ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  badge?: number;
};

const iconClass = "h-5 w-5";

const IconWhatsApp = (
  <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
  </svg>
);

const IconInstagram = (
  <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const IconCart = (
  <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
);

const IconTop = (
  <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
);

export function FloatingDiscMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const lines = useCartStore((state) => state.lines);
  const { totalItems } = getCartTotals(lines);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const shortcuts: Shortcut[] = [
    { label: "WhatsApp", icon: IconWhatsApp, href: siteConfig.whatsappLink, external: true },
    { label: "Instagram", icon: IconInstagram, href: siteConfig.instagram, external: true },
    { label: "Carrinho", icon: IconCart, href: "/carrinho", badge: totalItems },
    {
      label: "Voltar ao topo",
      icon: IconTop,
      onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
    },
  ];

  const itemClass =
    "group/item flex items-center gap-3 rounded-full bg-ink py-2 pl-4 pr-2 text-sm font-medium text-cream shadow-[0_10px_30px_rgba(0,0,0,0.35)] ring-1 ring-gold-agulha/30 transition-colors hover:bg-ink-soft focus-visible:outline-2 focus-visible:outline-gold-agulha";

  return (
    <div
      ref={rootRef}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3"
    >
      <ul
        id="atalhos-disco"
        aria-label="Atalhos"
        className={`flex flex-col items-end gap-2.5 ${open ? "" : "pointer-events-none"}`}
      >
        {shortcuts.map((item, i) => {
          const delay = (shortcuts.length - 1 - i) * 45;
          const content = (
            <>
              <span>{item.label}</span>
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gold text-ink transition-transform group-hover/item:scale-105">
                {item.icon}
                {item.badge ? (
                  <span className="absolute -top-1 -right-1 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-ink px-1 text-[10px] font-bold text-gold-agulha ring-1 ring-gold-agulha">
                    {item.badge}
                  </span>
                ) : null}
              </span>
            </>
          );
          return (
            <li
              key={item.label}
              className={`transition-all duration-300 ease-out ${
                open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${delay}ms` : "0ms" }}
            >
              {item.href ? (
                <Link
                  href={item.href}
                  tabIndex={open ? 0 : -1}
                  className={itemClass}
                  onClick={() => setOpen(false)}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {content}
                </Link>
              ) : (
                <button
                  type="button"
                  tabIndex={open ? 0 : -1}
                  className={itemClass}
                  onClick={() => {
                    item.onClick?.();
                    setOpen(false);
                  }}
                >
                  {content}
                </button>
              )}
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        aria-expanded={open}
        aria-controls="atalhos-disco"
        aria-label={open ? "Fechar atalhos" : "Abrir atalhos: WhatsApp, Instagram, carrinho e topo"}
        onClick={() => setOpen((v) => !v)}
        className={`relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-ink shadow-[0_10px_30px_rgba(0,0,0,0.45)] ring-1 transition-all duration-300 hover:scale-105 ${
          open ? "ring-gold-agulha scale-105" : "ring-gold-agulha/40"
        }`}
      >
        <Disc fast={open} />
        {!open && totalItems > 0 && (
          <span className="absolute -top-1 -right-1 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold-agulha px-1 text-[10px] font-bold text-ink">
            {totalItems}
          </span>
        )}
      </button>
    </div>
  );
}
