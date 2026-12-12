"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { mainNav, siteConfig } from "@/lib/content/site";
import { CartBadge } from "@/components/layout/CartBadge";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-ink text-cream transition-shadow duration-300 ${
        scrolled ? "shadow-[0_8px_24px_-16px_rgba(0,0,0,0.6)]" : ""
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center" aria-label={siteConfig.name}>
            <Image
              src="/brand/logo.svg"
              alt={siteConfig.name}
              width={1189}
              height={393}
              priority
              className="h-7 w-auto"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Navegação principal">
            {mainNav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-current={active ? "page" : undefined}
                  className={`group relative px-3 py-2 font-lab text-[11px] uppercase tracking-[0.22em] transition-colors ${
                    active ? "text-gold-agulha" : "text-cream/85 hover:text-gold-agulha"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-3 right-3 -bottom-px h-px origin-left bg-gold-agulha transition-transform duration-300 ease-out ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center">
            <span
              aria-hidden="true"
              className="hidden md:block mr-2 h-6 w-px bg-cream/15"
            />
            <CartBadge />
            <button
              type="button"
              className="md:hidden ml-2 p-2"
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                {menuOpen ? (
                  <path
                    d="M6 6l12 12M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M4 7h16M4 12h16M4 17h16"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="menu-mobile"
            className="md:hidden pb-4 flex flex-col gap-1"
            aria-label="Navegação móvel"
          >
            {mainNav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-current={active ? "page" : undefined}
                  className={`px-3 py-2 rounded font-lab text-[11px] uppercase tracking-[0.22em] transition-colors ${
                    active
                      ? "text-gold-agulha bg-ink-soft"
                      : "text-cream/85 hover:bg-ink-soft hover:text-gold-agulha"
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>

      {/* Hairline dourada — mesma linguagem das hairlines verticais do hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(228,196,104,0.08) 15%, rgba(228,196,104,0.34) 50%, rgba(228,196,104,0.08) 85%, transparent 100%)",
        }}
      />
    </header>
  );
}
