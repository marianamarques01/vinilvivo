import type { Metadata } from "next";
import Link from "next/link";
import { products, accessories } from "@/lib/content/products";
import { KitComparison } from "@/components/product/KitComparison";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ShowroomTile } from "@/components/product/ShowroomTile";

export const metadata: Metadata = {
  title: "Produtos",
  description:
    "Kits Vinil Vivo Clean Pro — do Básico à Rotina Completa de Cuidado — e linha de acessórios: balança de precisão, kit de limpeza para viagem e plásticos de proteção. Frete grátis para todo o Brasil.",
};

// Catálogo: 3 kits (Premium → Completo → Básico) + linha de acessórios.

export default function ProdutosPage() {

  return (
    <>
      {/* ═══════════════════════ HERO — a coleção ═══════════════════════ */}
      <section className="relative isolate overflow-hidden bg-ink text-cream">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(65% 50% at 90% 15%, rgba(228,196,104,0.14), transparent 65%), radial-gradient(50% 40% at 0% 100%, rgba(228,196,104,0.06), transparent 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 25%, rgba(255,255,255,0.5) 0.5px, transparent 1.5px), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.5) 0.5px, transparent 1.5px)",
            backgroundSize: "9px 9px, 13px 13px",
          }}
        />

        <Container className="relative pt-24 pb-20 sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-gold-agulha">
                  Kits e acessórios
                </p>
              </Reveal>
              <Reveal delay={80} y={18}>
                <h1 className="mt-6 font-display text-4xl sm:text-6xl lg:text-7xl font-medium leading-[1.02] tracking-tight">
                  Escolha seu kit.
                </h1>
              </Reveal>
              <Reveal delay={180}>
                <p className="mt-8 max-w-xl text-lg text-cream/75 leading-relaxed">
                  Do Básico à Rotina Completa de Cuidado. Todos os kits com frete grátis
                  para todo o Brasil. Pagamento seguro pelo checkout Yampi — 5% de
                  desconto no Pix ou até 6x no cartão.
                </p>
              </Reveal>
            </div>

            {/* Índice tipográfico à direita */}
            <Reveal delay={220} className="lg:col-span-4">
              <ol className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-cream/15 pt-8 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0 lg:grid-cols-1">
                {products.map((p, i) => (
                  <li key={p.slug} className="flex items-baseline gap-3">
                    <span className="font-display italic text-2xl text-gold-agulha leading-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Link
                      href={`/produtos/${p.slug}`}
                      className="text-sm text-cream/80 hover:text-gold-agulha transition-colors"
                    >
                      {p.shortName}
                    </Link>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ═══════════════════════ SHOWROOM ═══════════════════════ */}
      <section className="bg-cream text-ink py-24 sm:py-32">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end mb-16 sm:mb-20">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-gold-deep">
                  Kits de limpeza
                </p>
              </Reveal>
              <Reveal delay={80} y={16}>
                <h2 className="mt-4 font-display text-3xl sm:text-5xl leading-[1.05] font-medium max-w-2xl">
                  Do Básico à Rotina{" "}
                  <span className="italic text-ink/50">Completa de Cuidado.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={160} className="lg:col-span-4 lg:text-right">
              <p className="text-sm text-ink/60 max-w-sm lg:ml-auto">
                Todos os kits com frete grátis para todo o Brasil. Pagamento seguro pelo
                checkout Yampi.
              </p>
            </Reveal>
          </div>

          <KitComparison />
        </Container>
      </section>

      {/* ═══════════════════════ ACESSÓRIOS ═══════════════════════ */}
      <section id="acessorios" className="bg-cream text-ink pb-24 sm:pb-32 scroll-mt-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end mb-14 border-t border-ink/10 pt-20">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-gold-deep">
                  Linha de acessórios
                </p>
              </Reveal>
              <Reveal delay={80} y={16}>
                <h2 className="mt-4 font-display text-3xl sm:text-5xl leading-[1.05] font-medium max-w-2xl">
                  Sua Paixão Pelo Vinil Merece{" "}
                  <span className="italic text-ink/50">Cuidado em Cada Detalhe.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={160} className="lg:col-span-4 lg:text-right">
              <p className="text-sm text-ink/60 max-w-sm lg:ml-auto">
                Acessórios selecionados para proteger sua coleção, aprimorar a experiência
                sonora e cuidar dos seus discos onde quer que você esteja. Produtos no Brasil
                em pronta-entrega.
              </p>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 sm:gap-x-8 border-t border-ink/10">
            {accessories.map((p, i) => (
              <Reveal key={p.slug} delay={120 + i * 80} y={20} className="py-6 sm:py-12 border-b border-ink/10">
                <ShowroomTile product={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ═══════════════════════ NOTAS DE COMPRA ═══════════════════════ */}
      <section className="bg-ink text-cream py-24 sm:py-28 relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(55% 45% at 15% 100%, rgba(228,196,104,0.08), transparent 70%)",
          }}
        />
        <Container className="relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-gold-agulha">
                  Notas de compra
                </p>
              </Reveal>
              <Reveal delay={80} y={16}>
                <h2 className="mt-4 font-display text-3xl sm:text-4xl leading-[1.1] font-medium max-w-2xl">
                  Comprou, ganhou —{" "}
                  <span className="italic text-cream/50">chaveiro retrô exclusivo.</span>
                </h2>
              </Reveal>
            </div>
          </div>

          <dl className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 border-t border-cream/10 pt-12">
            {[
              {
                k: "Frete",
                v: "Grátis",
                d: "Para todo o Brasil. Produtos no Brasil em pronta-entrega.",
              },
              {
                k: "Pix",
                v: "5% off",
                d: "Desconto à vista no pagamento via Pix.",
              },
              {
                k: "Cartão",
                v: "Até 6x",
                d: "Aceitamos todos os cartões.",
              },
              {
                k: "Brinde",
                v: "Chaveiro",
                d: "Chaveiro retrô exclusivo nos kits Premium e Completo.",
              },
            ].map((n, i) => (
              <Reveal key={n.k} delay={i * 80} y={16}>
                <dt className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-cream/65">
                  {n.k}
                </dt>
                <dd className="mt-3 font-display italic text-3xl sm:text-4xl text-gold-agulha leading-none">
                  {n.v}
                </dd>
                <p className="mt-4 text-sm text-cream/60 leading-relaxed max-w-xs">{n.d}</p>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>
    </>
  );
}
