import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/lib/content/site";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale conosco — WhatsApp (31) 98404-2939 e e-mail vinilvivo.suporte@gmail.com. Dúvidas, reclamações e sugestões. Estamos às ordens!",
};

const channels = [
  {
    letter: "A",
    kicker: "Canal principal",
    label: "WhatsApp",
    body: "Resposta em algumas horas em dia útil. Pergunta de pedido, produto ou parceria.",
    value: siteConfig.whatsapp,
    href: siteConfig.whatsappLink,
  },
  {
    letter: "B",
    kicker: "Suporte por escrito",
    label: "E-mail",
    body: "Melhor caminho para anexos, notas fiscais, pedidos de atacado com CNPJ.",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    letter: "C",
    kicker: "Bastidores",
    label: "Instagram",
    body: "Lotes novos, testes de fórmula, foto de sebo. Menos suporte, mais recado.",
    value: siteConfig.instagramHandle,
    href: siteConfig.instagram,
  },
];

export default function ContatoPage() {
  return (
    <>
      {/* ═══════════════════════ HERO ═══════════════════════ */}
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
          <Reveal>
            <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-gold-agulha">
              Fale conosco
            </p>
          </Reveal>
          <Reveal delay={80} y={18}>
            <h1 className="mt-6 font-display text-4xl sm:text-6xl lg:text-7xl font-medium leading-[1.02] tracking-tight max-w-3xl">
              Dúvidas, reclamações
              <br />
              <span className="italic text-cream/60">e sugestões. Estamos às ordens!</span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-8 max-w-xl text-lg text-cream/75 leading-relaxed">
              Canal WhatsApp {siteConfig.whatsapp} · E-mail {siteConfig.email}.
              Atendimento a partir de Belo Horizonte (MG) para todo o Brasil.
            </p>
          </Reveal>
          <Reveal delay={260} y={20}>
            <div className="relative mt-14 aspect-[1280/427] w-full overflow-hidden rounded-2xl ring-1 ring-gold-agulha/25">
              <Image
                src="/brand/banner-fale-conosco.jpg"
                alt={`Fale conosco: WhatsApp ${siteConfig.whatsapp} e e-mail ${siteConfig.email}. Dúvidas, reclamações e sugestões — estamos às ordens!`}
                fill
                sizes="(min-width: 1152px) 1152px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ═══════════════════════ CANAIS ═══════════════════════ */}
      <section className="bg-cream text-ink py-24 sm:py-32">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end mb-14 sm:mb-20">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-gold-deep">
                  Escolha o canal
                </p>
              </Reveal>
              <Reveal delay={80} y={16}>
                <h2 className="mt-4 font-display text-3xl sm:text-5xl leading-[1.05] font-medium max-w-2xl">
                  Três formas de chegar —{" "}
                  <span className="italic text-ink/50">todas dão no mesmo lugar.</span>
                </h2>
              </Reveal>
            </div>
          </div>

          <ul className="grid gap-0 md:grid-cols-3 border-t border-ink/10">
            {channels.map((c, i) => (
              <Reveal
                key={c.letter}
                delay={i * 100}
                y={16}
                as="li"
                className={`flex flex-col gap-5 py-10 md:py-14 border-b border-ink/10 ${
                  i > 0 ? "md:border-l md:pl-8" : ""
                } ${i < 2 ? "md:pr-8" : ""}`}
              >
                <div className="flex items-baseline gap-4">
                  <span
                    className="font-display italic font-medium text-4xl sm:text-5xl text-gold-deep leading-none"
                    aria-hidden="true"
                  >
                    {c.letter}
                  </span>
                  <div>
                    <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-ink/60">
                      {c.kicker}
                    </p>
                    <p className="mt-2 font-display font-medium text-xl">{c.label}</p>
                  </div>
                </div>
                <p className="text-ink/70 text-sm leading-relaxed max-w-xs">{c.body}</p>
                <a
                  href={c.href}
                  className="mt-auto font-display italic text-lg text-ink border-b border-gold-deep/30 pb-1 self-start hover:text-gold-deep hover:border-gold-deep transition-colors"
                >
                  {c.value}
                </a>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* ═══════════════════════ FORMULÁRIO + FICHA ═══════════════════════ */}
      <section className="bg-ink text-cream py-24 sm:py-32 relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(60% 45% at 15% 100%, rgba(228,196,104,0.08), transparent 70%), radial-gradient(50% 40% at 100% 0%, rgba(228,196,104,0.10), transparent 70%)",
          }}
        />
        <Container className="relative">
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
            {/* Coluna esquerda — pull quote + ficha */}
            <div className="lg:col-span-5">
              <Reveal>
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-gold-agulha">
                  Ou escreva por aqui
                </p>
              </Reveal>
              <Reveal delay={80} y={18}>
                <p className="mt-6 font-display italic text-3xl sm:text-4xl leading-[1.1] text-cream max-w-md">
                  &ldquo;A gente responde na mesma voz que escreve o resto do site.
                  Direto, sem script.&rdquo;
                </p>
              </Reveal>

              <Reveal delay={180}>
                <dl className="mt-14 space-y-6 border-t border-cream/15 pt-8">
                  <div>
                    <dt className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-cream/65">
                      Razão social
                    </dt>
                    <dd className="mt-2 text-sm text-cream/85">{siteConfig.legalName}</dd>
                  </div>
                  <div>
                    <dt className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-cream/65">
                      CNPJ
                    </dt>
                    <dd className="mt-2 text-sm text-cream/85 font-lab">{siteConfig.cnpj}</dd>
                  </div>
                  <div>
                    <dt className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-cream/65">
                      Localização
                    </dt>
                    <dd className="mt-2 text-sm text-cream/85">{siteConfig.city}</dd>
                  </div>
                </dl>
              </Reveal>
            </div>

            {/* Coluna direita — formulário */}
            <Reveal delay={200} y={20} className="lg:col-span-7">
              <div className="border-t border-cream/15 pt-8">
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-cream/65">
                  Formulário
                </p>
                <h2 className="mt-3 font-display font-medium text-2xl sm:text-3xl">
                  Envie uma mensagem
                </h2>
              </div>

              {/*
               * O ContactForm usa `bg-cream text-ink` nos inputs, o que casa bem
               * mesmo com o fundo escuro da seção: os campos ficam como papel
               * de encarte sobre o encarte preto — reforça a estética editorial.
               */}
              <div className="mt-8">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
