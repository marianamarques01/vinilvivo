import type { Metadata } from "next";
import { faqItems } from "@/lib/content/faq";
import { siteConfig } from "@/lib/content/site";
import { Container } from "@/components/ui/Container";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Perguntas Frequentes",
  description:
    "Dúvidas frequentes sobre o Vinil Vivo Clean Pro: fórmula, segurança, resultados, rendimento do frasco de 100 ml e limpeza da agulha.",
};

/**
 * O FAQ é organizado em três seções, com numeração Q.NN contínua.
 * Partição sobre os itens de lib/content/faq.ts:
 *   0,1,2,4,7 → sobre a fórmula
 *   3,5,6     → resultados (o que resolve e o que não resolve)
 *   8,9,10    → uso e manutenção
 * Se a fonte crescer, revisitar esta partição.
 */
const partition = (() => {
  const pick = (idx: number[]) => idx.map((i) => faqItems[i]).filter(Boolean);
  return {
    formula: pick([0, 1, 2, 4, 7]),
    results: pick([3, 5, 6]),
    use: pick([8, 9, 10]),
  };
})();

const sections = [
  {
    letter: "A",
    kicker: "Sobre a fórmula",
    title: "O que o produto é — e o que não é.",
    items: partition.formula,
  },
  {
    letter: "B",
    kicker: "Resultados",
    title: "O que a limpeza resolve — e o que não resolve.",
    items: partition.results,
  },
  {
    letter: "C",
    kicker: "Uso e manutenção",
    title: "Agulha, rendimento e limpeza ultrassônica.",
    items: partition.use,
  },
];

export default function FaqPage() {
  return (
    <>
      {/* ═══════════════════════ HERO ═══════════════════════ */}
      <section className="relative isolate overflow-hidden bg-ink text-cream">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(65% 50% at 85% 15%, rgba(228,196,104,0.14), transparent 65%), radial-gradient(50% 40% at 5% 100%, rgba(228,196,104,0.06), transparent 70%)",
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
                  Dúvidas frequentes
                </p>
              </Reveal>
              <Reveal delay={80} y={18}>
                <h1 className="mt-6 font-display text-4xl sm:text-6xl lg:text-7xl font-medium leading-[1.02] tracking-tight max-w-3xl">
                  Perguntas
                  <br />
                  <span className="italic text-cream/60">e Respostas.</span>
                </h1>
              </Reveal>
              <Reveal delay={180}>
                <p className="mt-8 max-w-xl text-lg text-cream/75 leading-relaxed">
                  Preferimos responder direto — inclusive quando a resposta é
                  &ldquo;isso o produto não resolve&rdquo;. Este é o dossiê completo,
                  em três seções.
                </p>
              </Reveal>
            </div>

            {/* Índice de seções */}
            <Reveal delay={220} className="lg:col-span-4">
              <ol className="grid gap-4 border-t border-cream/15 pt-8 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                {sections.map((s) => (
                  <li key={s.letter} className="flex items-baseline gap-4">
                    <a
                      href={`#secao-${s.letter}`}
                      className="flex items-baseline gap-4 group"
                    >
                      <span className="font-display italic text-3xl text-gold-agulha leading-none">
                        {s.letter}
                      </span>
                      <span>
                        <span className="block font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-cream/65">
                          {s.items.length}{" "}
                          {s.items.length === 1 ? "pergunta" : "perguntas"}
                        </span>
                        <span className="block mt-1 text-sm text-cream/85 group-hover:text-gold-agulha transition-colors">
                          {s.kicker}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ═══════════════════════ SEÇÕES ═══════════════════════ */}
      <section className="bg-cream text-ink py-24 sm:py-32">
        <Container className="max-w-4xl">
          {sections.map((s, i) => {
            // offset acumulado para numeração contínua Q.01 ... Q.NN
            const offset = sections.slice(0, i).reduce((sum, x) => sum + x.items.length, 0);
            return (
              <div
                key={s.letter}
                id={`secao-${s.letter}`}
                className={i === 0 ? "" : "mt-24 sm:mt-32"}
              >
                <Reveal>
                  <div className="grid grid-cols-12 gap-6 items-baseline mb-10 sm:mb-14">
                    <p
                      className="col-span-3 sm:col-span-2 font-display italic font-medium text-gold-deep text-6xl sm:text-7xl leading-none"
                      aria-hidden="true"
                    >
                      {s.letter}
                    </p>
                    <div className="col-span-9 sm:col-span-10">
                      <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-gold-deep">
                        Seção {s.letter} · {s.kicker}
                      </p>
                      <h2 className="mt-3 font-display font-medium text-2xl sm:text-3xl lg:text-4xl leading-tight max-w-2xl">
                        {s.title}
                      </h2>
                    </div>
                  </div>
                </Reveal>
                <Reveal delay={120} y={16}>
                  <Accordion items={s.items} startIndex={offset} />
                </Reveal>
              </div>
            );
          })}
        </Container>
      </section>

      {/* ═══════════════════════ CTA — falar direto ═══════════════════════ */}
      <section className="bg-ink text-cream py-24 sm:py-28 relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(55% 45% at 50% 100%, rgba(228,196,104,0.10), transparent 70%)",
          }}
        />
        <Container className="relative text-center">
          <Reveal>
            <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-gold-agulha">
              Não achou a resposta
            </p>
          </Reveal>
          <Reveal delay={100} y={16}>
            <h2 className="mt-6 font-display text-3xl sm:text-5xl font-medium max-w-2xl mx-auto leading-[1.08]">
              Manda pergunta direto.
              <br />
              <span className="italic text-cream/60">A gente responde na mesma voz.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <ButtonLink href="/contato">Fale conosco</ButtonLink>
              <ButtonLink href="/produtos" variant="secondary-inverse">
                Ver os produtos
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          url: `${siteConfig.url}/faq`,
          mainEntity: faqItems.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }}
      />
    </>
  );
}
