import Link from "next/link";
import Image from "next/image";
import { mainNav, policyNav, siteConfig } from "@/lib/content/site";
import { products } from "@/lib/content/products";

export function Footer() {
  return (
    <footer className="relative bg-ink text-cream">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(228,196,104,0.08) 15%, rgba(228,196,104,0.34) 50%, rgba(228,196,104,0.08) 85%, transparent 100%)",
          boxShadow: "0 -6px 22px rgba(228,196,104,0.10)",
        }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-16 pb-12 grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="col-span-2">
          <Link href="/" className="inline-flex items-center" aria-label={siteConfig.name}>
            <Image
              src="/brand/logo.svg"
              alt={siteConfig.name}
              width={1189}
              height={393}
              className="h-8 w-auto"
            />
          </Link>
          <p className="mt-3 font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-gold-agulha">
            {siteConfig.tagline}
          </p>
          <p className="mt-4 text-sm text-cream/80 max-w-xs">
            <span className="font-display font-medium text-cream">Vinil Vivo Clean Pro</span>
            <br />
            Solução Avançada para Limpeza Profunda de Discos de Vinil
          </p>
          <ul className="mt-6 space-y-1.5 text-sm text-cream/75">
            <li>
              E-mail:{" "}
              <a href={`mailto:${siteConfig.email}`} className="hover:text-gold-agulha transition-colors">
                {siteConfig.email}
              </a>
            </li>
            <li>
              WhatsApp:{" "}
              <a href={siteConfig.whatsappLink} className="hover:text-gold-agulha transition-colors">
                {siteConfig.whatsapp}
              </a>
            </li>
            <li>
              Instagram:{" "}
              <a href={siteConfig.instagram} className="hover:text-gold-agulha transition-colors">
                {siteConfig.instagramHandle}
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Produtos no rodapé">
          <h2 className="text-sm font-semibold text-gold-agulha mb-3">Produtos</h2>
          <ul className="space-y-2 text-sm">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/produtos/${p.slug}`} className="text-cream/80 hover:text-gold-agulha transition-colors">
                  {p.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Navegação institucional no rodapé">
          <h2 className="text-sm font-semibold text-gold-agulha mb-3">A Marca</h2>
          <ul className="space-y-2 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="text-cream/80 hover:text-gold-agulha transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Políticas no rodapé">
          <h2 className="text-sm font-semibold text-gold-agulha mb-3">Políticas</h2>
          <ul className="space-y-2 text-sm">
            {policyNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-cream/80 hover:text-gold-agulha transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-cream/55">
          <p>
            CNPJ: {siteConfig.cnpj} | {siteConfig.city}
          </p>
          <p>© 2026 - Vinil Vivo. Todos os direitos reservados</p>
        </div>
      </div>
    </footer>
  );
}
