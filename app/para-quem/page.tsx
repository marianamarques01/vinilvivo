import type { Metadata } from "next";
import Link from "next/link";
import { personas } from "@/lib/content/personas";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Para Quem É",
  description:
    "Vinil Vivo Clean Pro para colecionadores, DJs, lojas e sebos — três retratos, três lados do mesmo disco.",
};

/**
 * Cada persona é um "lado" do disco. Retrato editorial com título italic gigante,
 * corpo e bullets como créditos de encarte. A alternância de fundo (ink → cream →
 * ink) sublinha a mudança de personagem sem depender de card contorno.
 */
const sides = ["Lado A", "Lado B", "Lado C"];

// mapa "escuro" para o retrato e o gutter — o ink é o fundo padrão editorial;
// cream é o miolo de "quebra" no lado B para respirar entre dois inks.
const sideThemes = [
  {
    // Lado A — Colecionadores
    background: "bg-ink text-cream",
    kicker: "text-gold-agulha",
    numeral: "text-cream/12",
    body: "text-cream/75",
    detail: "text-cream/60",
    title: "text-cream",
    bullet: "text-gold-agulha",
    divider: "border-cream/10",
    accent: "text-gold-agulha",
  },
  {
    // Lado B — DJs
    background: "bg-cream text-ink",
    kicker: "text-gold-deep",
    numeral: "text-ink/10",
    body: "text-ink/75",
    detail: "text-ink/60",
    title: "text-ink",
    bullet: "text-gold-deep",
    divider: "border-ink/10",
    accent: "text-gold-deep",
  },
  {
    // Lado C — Revenda
    background: "bg-ink text-cream",
    kicker: "text-gold-agulha",
    numeral: "text-cream/12",
    body: "text-cream/75",
    detail: "text-cream/60",
    title: "text-cream",
    bullet: "text-gold-agulha",
    divider: "border-cream/10",
    accent: "text-gold-agulha",
  },
];

export default function ParaQuemPage() {
  return (
    <>
      {/* ═══════════════════════ HERO — quem escuta ═══════════════════════ */}
      <section className="relative isolate overflow-hidden bg-ink text-cream">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(65% 50% at 15% 20%, rgba(228,196,104,0.14), transparent 65%), radial-gradient(50% 40% at 100% 100%, rgba(228,196,104,0.06), transparent 70%)",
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

        <Container className="relative pt-24 pb-24 sm:pt-32 sm:pb-32 lg:pt-40 lg:pb-36">
          <Reveal>
            <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-gold-agulha">
              Para quem é · Três retratos
            </p>
          </Reveal>
          <Reveal delay={80} y={18}>
            <h1 className="mt-6 font-display text-4xl sm:text-6xl lg:text-7xl font-medium leading-[1.02] tracking-tight max-w-4xl">
              Quem trata a coleção como acervo,
              <br />
              <span className="italic text-cream/60">não como hobby.</span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-8 max-w-2xl text-lg text-cream/75 leading-relaxed">
              O Clean Pro atende três perfis muito diferentes, unidos por uma coisa só —
              cada um depende do disco estar bom <em>de verdade</em>, não só de aparência.
              Este é o lado de cada um.
            </p>
          </Reveal>

          {/* índice de "faixas" */}
          <Reveal delay={260}>
            <ol className="mt-14 grid gap-6 sm:grid-cols-3 border-t border-cream/15 pt-8">
              {personas.map((p, i) => (
                <li key={p.slug} className="flex items-baseline gap-4">
                  <span className="font-display italic text-3xl sm:text-4xl text-gold-agulha leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-cream/65">
                      {sides[i]}
                    </p>
                    <p className="mt-1 font-display font-medium text-lg text-cream">{p.title}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      {/* ═══════════════════════ OS TRÊS LADOS ═══════════════════════ */}
      {personas.map((p, i) => {
        const t = sideThemes[i];
        const isReversed = i % 2 === 1;
        return (
          <section key={p.slug} className={`${t.background} py-24 sm:py-32 relative overflow-hidden`}>
            {/* vinheta discreta em cada lado */}
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              aria-hidden="true"
              style={{
                background: isReversed
                  ? "radial-gradient(55% 45% at 15% 100%, rgba(125,95,28,0.05), transparent 70%)"
                  : "radial-gradient(55% 45% at 85% 15%, rgba(228,196,104,0.08), transparent 70%)",
              }}
            />
            <Container className="relative">
              <div
                className={`grid gap-12 lg:grid-cols-12 lg:gap-16 items-start ${
                  isReversed ? "lg:[&>*:first-child]:col-start-6" : ""
                }`}
              >
                {/* coluna do "retrato" — numeral + título gigante */}
                <Reveal className={`lg:col-span-5 ${isReversed ? "lg:order-2" : ""}`}>
                  <p className={`font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] ${t.kicker}`}>
                    {sides[i]} · Perfil {String(i + 1).padStart(2, "0")}
                  </p>
                  <p
                    className={`mt-6 font-display italic font-medium leading-none tracking-tight text-[7rem] sm:text-[9rem] lg:text-[11rem] ${t.numeral}`}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2
                    className={`-mt-6 font-display font-medium leading-[1.02] tracking-tight text-4xl sm:text-5xl lg:text-6xl ${t.title}`}
                  >
                    {p.title}
                  </h2>
                  <p
                    className={`mt-8 font-display italic text-xl sm:text-2xl leading-tight max-w-md ${t.accent}`}
                  >
                    &ldquo;{p.hook}&rdquo;
                  </p>
                </Reveal>

                {/* coluna do corpo — parágrafos + créditos */}
                <Reveal
                  delay={140}
                  y={18}
                  className={`lg:col-span-7 ${isReversed ? "lg:order-1" : ""}`}
                >
                  <div className={`space-y-6 border-t ${t.divider} pt-8`}>
                    {p.body.map((paragraph, idx) => (
                      <p key={idx} className={`${t.body} leading-relaxed max-w-xl text-base sm:text-lg`}>
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {/* créditos do encarte */}
                  <div className={`mt-10 border-t ${t.divider} pt-6`}>
                    <p className={`font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] ${t.detail}`}>
                      No que ele resolve
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {p.bullets.map((b) => (
                        <li key={b} className="flex gap-3 items-baseline">
                          <span
                            className={`font-display italic text-sm leading-none ${t.bullet}`}
                            aria-hidden="true"
                          >
                            —
                          </span>
                          <span className={`${t.body} text-sm sm:text-base leading-relaxed`}>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {p.slug === "revenda" && (
                    <div className="mt-10">
                      <ButtonLink href="/para-quem/revenda" variant="secondary-inverse">
                        Falar sobre atacado
                      </ButtonLink>
                    </div>
                  )}
                </Reveal>
              </div>
            </Container>
          </section>
        );
      })}

      {/* ═══════════════════════ CODA — CTA ═══════════════════════ */}
      <section className="bg-cream text-ink py-24 sm:py-28">
        <Container className="text-center">
          <Reveal>
            <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-gold-deep">
              Independente do lado
            </p>
          </Reveal>
          <Reveal delay={100} y={16}>
            <h2 className="mt-6 font-display text-3xl sm:text-5xl font-medium max-w-3xl mx-auto leading-[1.08]">
              O disco só toca de um jeito.
              <br />
              <span className="italic text-ink/50">Limpo.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <ButtonLink href="/produtos">Ver os produtos</ButtonLink>
              <Link
                href="/como-funciona"
                className="inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 hover:text-gold-deep"
              >
                Ver o ritual completo
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
