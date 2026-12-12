import Image from "next/image";
import Link from "next/link";
import { accessories } from "@/lib/content/products";
import { KitComparison } from "@/components/product/KitComparison";
import { faqItems } from "@/lib/content/faq";
import { testimonials } from "@/lib/content/testimonials";
import { siteConfig } from "@/lib/content/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { ShowroomTile } from "@/components/product/ShowroomTile";
import { TestimonialsSection } from "@/components/product/TestimonialsSection";
import { HeroRecord } from "@/components/home/HeroRecord";

const SHOW_CONTACT_SECTION = false;

const channels = [
  {
    letter: "A",
    kicker: "Canal principal",
    label: "WhatsApp",
    body:
      "Resposta em algumas horas em dia útil. Pergunta de pedido, produto ou parceria.",
    value: siteConfig.whatsapp,
    href: siteConfig.whatsappLink,
  },
  {
    letter: "B",
    kicker: "Suporte por escrito",
    label: "E-mail",
    body:
      "Melhor caminho para anexos, notas fiscais, pedidos de atacado com CNPJ.",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    letter: "C",
    kicker: "Bastidores",
    label: "Instagram",
    body:
      "Lotes novos, testes de fórmula, foto de sebo. Menos suporte, mais recado.",
    value: siteConfig.instagramHandle,
    href: siteConfig.instagram,
  },
] as const;

const audiences = [
  { title: "Colecionadores Exigentes" },
  { title: "DJs Profissionais" },
  { title: "Lojas de Discos" },
  { title: "Sebos e Revendedores" },
  { title: "Selos e Acervos" },
  { title: "Uso Doméstico Avançado" },
] as const;

const formulaFeatures = [
  {
    title: "Agentes Tensoativos de Precisão",
    body: "Penetram profundamente nos sulcos sem deixar resíduos",
  },
  {
    title: "Álcool Isopropílico Farmacêutico",
    body: "Dissolve óleos e impurezas sem agredir o vinil",
  },
  {
    title: "Aditivos Antiestáticos",
    body: "Reduzem a atração de poeira após a limpeza",
  },
  {
    title: "pH Neutro e Seguro",
    body: "Compatível com todos os tipos de vinil e equipamentos",
  },
] as const;

/** Versão curta das 4 etapas para a home — o texto completo fica em /como-funciona. */
const stepSummaries = [
  "Pincel antiestático e flanela tiram a poeira solta.",
  "4 a 6 jatos do Clean Pro, espalhe com o pincel e remova com a flanela.",
  "Enxágue Final e flanela 600 GSM para secar e dar brilho.",
  "Escova Stylus limpa a agulha. Pronto para tocar.",
] as const;

const stepTitles = [
  "Pré-limpeza",
  "Vinil Vivo Clean Pro em Ação",
  "Enxágue e Brilho",
  "Cuidado Com a Agulha",
] as const;

export default function HomePage() {

  return (
    <>
      {/* ————————————————————————————————————————— HERO ————————————————————————————————————————— */}
      {/*
       * O vinil é o protagonista: um disco grande girando de verdade, que começa
       * sujo e se limpa sozinho (Antes → Depois). Texto curto à esquerda.
       */}
      <section className="relative isolate overflow-hidden bg-ink text-cream">
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05] mix-blend-overlay"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4) 0.5px, transparent 1.5px), radial-gradient(circle at 70% 70%, rgba(255,255,255,0.4) 0.5px, transparent 1.5px)",
            backgroundSize: "10px 10px, 14px 14px",
          }}
        />

        <Container className="relative grid items-center gap-10 pt-10 pb-16 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:pt-12 lg:pb-20">
          <div className="relative z-10 lg:col-span-6">
            <Reveal>
              <p className="inline-flex items-center gap-2.5 rounded-full bg-cream/[0.04] py-1.5 pl-2 pr-4 ring-1 ring-gold-agulha/25 font-lab text-[11px] sm:text-xs uppercase tracking-[0.2em] text-cream/80">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inset-0 rounded-full bg-gold-agulha/60 motion-safe:animate-ping" />
                  <span className="relative h-2 w-2 rounded-full bg-gold-agulha" />
                </span>
                Limpeza profunda para vinil
              </p>
            </Reveal>

            <Reveal delay={80} y={16}>
              <h1 className="mt-7 font-display font-medium tracking-tight leading-[0.95] text-[3.1rem] sm:text-7xl lg:text-[4.6rem] xl:text-[5.4rem]">
                <span className="block sm:whitespace-nowrap">Menos Chiado.</span>
                <span className="block sm:whitespace-nowrap italic text-gold-agulha">Mais Música.</span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-8 flex max-w-md gap-5">
                <span className="mt-2 h-px w-10 flex-none bg-gold-agulha" aria-hidden="true" />
                <p className="text-lg text-cream/75 leading-relaxed">
                  <span className="text-cream">Seu vinil novo de novo.</span> O Clean Pro tira dos
                  sulcos o que a água não alcança — sem resíduo, sem agredir o disco.
                </p>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <ButtonLink href="#produtos" size="lg">
                  Escolha seu kit <span aria-hidden="true">→</span>
                </ButtonLink>
                <Link
                  href="#como-funciona"
                  className="text-sm font-medium text-cream/80 underline decoration-cream/25 underline-offset-[6px] transition-colors hover:text-gold-agulha hover:decoration-gold-agulha"
                >
                  Como funciona
                </Link>
              </div>
            </Reveal>

            {/* Prova: ficha técnica curta + a voz de quem usa */}
            <Reveal delay={320}>
              <div className="mt-12 grid gap-6 border-t border-cream/10 pt-7 sm:grid-cols-[auto_1fr] sm:gap-10">
                <ul className="flex flex-wrap gap-x-5 gap-y-2 font-lab text-[11px] sm:text-xs uppercase tracking-[0.18em] text-cream/70 sm:flex-col">
                  {["pH neutro", "Antiestático", "Sem resíduo"].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="text-gold-agulha" aria-hidden="true">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <figure className="sm:border-l sm:border-cream/10 sm:pl-10">
                  <blockquote className="font-display italic text-lg leading-snug text-cream/90">
                    “Meus discos nunca soaram tão bem.”
                  </blockquote>
                  <figcaption className="mt-2 text-sm text-cream/55">
                    {testimonials[0].name} · {testimonials[0].role}
                  </figcaption>
                </figure>
              </div>
            </Reveal>
          </div>

          <div className="min-w-0 lg:col-span-6 lg:-mr-6 xl:-mr-16">
            <HeroRecord />
          </div>
        </Container>
      </section>

      {/* ————————————————————————————— PRODUTOS (catálogo editorial) ————————————————————————————— */}
      <section
        id="produtos"
        className="bg-cream text-ink py-24 sm:py-32 scroll-mt-20"
      >
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-gold-deep">
                  Escolha seu kit
                </p>
              </Reveal>
              <Reveal delay={80} y={16}>
                <h2 className="mt-4 font-display text-3xl sm:text-5xl leading-[1.05] font-medium max-w-xl">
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

          <div className="mt-14 sm:mt-20">
            <KitComparison />
          </div>
          <p className="mt-10 text-center text-sm text-ink/60">
            Pagamento seguro pelo checkout Yampi · 5% de desconto no Pix · Até 6x no cartão
          </p>
        </Container>
      </section>

      {/* ————————————————————————————— ACESSÓRIOS ————————————————————————————— */}
      <section
        id="acessorios"
        className="bg-cream-deep/40 text-ink py-24 sm:py-32 scroll-mt-20 border-t border-ink/10"
      >
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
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
                sonora e cuidar dos seus discos onde quer que você esteja.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-2 lg:grid-cols-3 gap-x-4 sm:gap-x-8 border-t border-ink/10">
            {accessories.map((p, i) => (
              <Reveal key={p.slug} delay={120 + i * 80} y={20} className="py-6 sm:py-12 border-b border-ink/10">
                <ShowroomTile product={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ————————————————————— O QUE É — apresentação editorial do produto ————————————————————— */}
      <section className="relative isolate overflow-hidden bg-ink text-cream py-20 sm:py-28">
        {/* Fundo em camadas — bokeh dourado + grão de filme, coerente com a foto */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(55% 60% at 80% 40%, rgba(228,196,104,0.10), transparent 70%), radial-gradient(45% 50% at 15% 85%, rgba(228,196,104,0.06), transparent 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 25%, rgba(255,255,255,0.5) 0.5px, transparent 1.5px), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.5) 0.5px, transparent 1.5px)",
            backgroundSize: "10px 10px, 14px 14px",
          }}
        />
        {/* Hairline superior dourada, encerra a seção anterior */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(228,196,104,0.06) 20%, rgba(228,196,104,0.3) 50%, rgba(228,196,104,0.06) 80%, transparent 100%)",
          }}
        />

        <Container className="relative">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16 lg:items-center">
            {/* Coluna texto */}
            <div className="lg:col-span-6">
              <Reveal>
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-gold-agulha">
                  A tecnologia da fórmula
                </p>
              </Reveal>
              <Reveal delay={80} y={16}>
                <h2 className="mt-6 font-display text-3xl sm:text-5xl leading-[1.05] font-medium max-w-xl">
                  Limpeza Segura e Profunda{" "}
                  <span className="italic text-cream/60">nos Sulcos do Vinil</span>
                </h2>
              </Reveal>
              <Reveal delay={160}>
                <div className="mt-8 h-px w-16 bg-gold-agulha" />
              </Reveal>
              <Reveal delay={220}>
                <p className="mt-8 max-w-md text-lg text-cream/85 leading-relaxed">
                  Disco que parece limpo ainda guarda resíduo nos sulcos. O Clean Pro alcança
                  onde a água não chega — sem agredir o vinil.
                </p>
              </Reveal>
              <Reveal delay={300}>
                <Link
                  href="/como-funciona"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-gold-agulha hover:underline underline-offset-4"
                >
                  Conheça a fórmula em detalhes <span aria-hidden="true">→</span>
                </Link>
              </Reveal>

            </div>

            {/* Coluna imagem */}
            <Reveal delay={200} y={20} className="lg:col-span-6">
              <div className="relative">
                <div className="relative mx-auto aspect-[3/2] w-full overflow-hidden rounded-sm">
                  <Image
                    src="/brand/ambiente-kit.jpg"
                    alt="Frascos Vinil Vivo Clean Pro e Enxágue Final com flanelas, pincel e escova stylus sobre um disco de vinil"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>
                {/* Caption editorial logo abaixo da foto */}
                <p className="mt-4 flex items-center justify-center gap-3 font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-cream/65">
                  <span className="h-px w-8 bg-cream/25" aria-hidden="true" />
                  Clean Pro + Enxágue Final · 100 ml
                  <span className="h-px w-8 bg-cream/25" aria-hidden="true" />
                </p>
              </div>
            </Reveal>
          </div>

          <dl className="mt-14 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 border-t border-cream/10">
            {formulaFeatures.map((f, i) => (
              <Reveal
                key={f.title}
                delay={i * 80}
                y={16}
                className={`py-6 sm:py-10 border-b border-cream/10 lg:border-b-0 ${
                  i > 0 ? "lg:border-l lg:border-cream/10 lg:pl-6" : ""
                } ${i % 2 === 1 ? "border-l border-cream/10 pl-4 sm:pl-6" : "pr-4 sm:pr-6"} lg:pr-6`}
              >
                <span className="font-display italic text-3xl text-gold-agulha/70 leading-none" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <dt className="mt-3 sm:mt-4 font-display font-medium text-base sm:text-lg text-cream leading-snug">
                  {f.title}
                </dt>
                <dd className="mt-2 text-sm text-cream/65 leading-relaxed">{f.body}</dd>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      {/* ————————————————————————————— COMO FUNCIONA — 4 etapas ————————————————————————————— */}
      <section id="como-funciona" className="bg-cream text-ink py-24 sm:py-32 scroll-mt-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-gold-deep">
                  Como funciona
                </p>
              </Reveal>
              <Reveal delay={80} y={16}>
                <h2 className="mt-4 font-display text-3xl sm:text-5xl leading-[1.05] font-medium">
                  Quatro etapas.{" "}
                  <span className="italic text-ink/50">Disco pronto para tocar.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={160} className="lg:col-span-5 lg:text-right">
              <Link
                href="/como-funciona"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-gold-deep hover:underline underline-offset-4"
              >
                Ver o passo a passo completo <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>

          <ol className="mt-12 sm:mt-16 -mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 sm:mx-0 sm:px-0 sm:pb-0 sm:gap-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible sm:border-t sm:border-ink/10">
            {stepSummaries.map((step, i) => (
              <Reveal
                key={stepTitles[i]}
                as="li"
                delay={i * 90}
                y={20}
                className={`flex w-[82%] flex-none snap-start flex-col gap-4 rounded-2xl bg-cream-deep/60 p-6 sm:w-auto sm:rounded-none sm:bg-transparent sm:p-0 sm:py-10 sm:border-b sm:border-ink/10 lg:border-b-0 ${
                  i > 0 ? "lg:border-l lg:border-ink/10 lg:pl-6" : ""
                } ${i % 2 === 1 ? "sm:border-l sm:border-ink/10 sm:pl-6" : "sm:pr-6"} lg:pr-6`}
              >
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-gold-deep">
                  Etapa {i + 1}
                </p>
                <h3 className="font-display font-medium text-xl leading-tight">{stepTitles[i]}</h3>
                <p className="text-sm text-ink/70 leading-relaxed">{step}</p>
              </Reveal>
            ))}
          </ol>
          <p className="mt-6 text-sm text-ink/55 sm:hidden">Deslize para ver as quatro etapas →</p>
          <p className="mt-4 sm:mt-8 text-sm italic text-ink/60">
            Alguns itens são fornecidos com exclusividade no Kit Premium.
          </p>
        </Container>
      </section>

      {/* ————————————————————————————— PARA QUEM É ————————————————————————————— */}
      <section
        id="para-quem"
        className="relative isolate overflow-hidden bg-ink text-cream py-24 sm:py-32 scroll-mt-20"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(55% 45% at 100% 15%, rgba(228,196,104,0.10), transparent 70%), radial-gradient(50% 40% at 0% 100%, rgba(228,196,104,0.05), transparent 70%)",
          }}
        />
        <Container className="relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-gold-agulha">
                  Feito para
                </p>
              </Reveal>
              <Reveal delay={80} y={16}>
                <h2 className="mt-4 font-display text-3xl sm:text-5xl leading-[1.05] font-medium max-w-none sm:whitespace-nowrap">
                  Quem trata coleção como{" "}
                  <span className="italic text-cream/60">acervo.</span>
                </h2>
              </Reveal>
            </div>
          </div>

          {/*
           * Grade 2×3 (sm) / 3×2 (lg) de perfis. Cada célula: numeral italic gigante
           * + título serif + corpo curto. Hairlines dividem a grade sem cards.
           */}
          <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-cream/10">
            {audiences.map((a, i) => {
              const col = i % 3;
              const rowLg = Math.floor(i / 3);
              return (
                <Reveal
                  key={a.title}
                  delay={200 + i * 80}
                  y={20}
                  className={[
                    "group relative flex flex-col gap-5 py-6 sm:py-8 border-b border-cream/10",
                    col > 0 ? "lg:border-l lg:border-cream/10 lg:pl-8" : "",
                    col < 2 ? "lg:pr-8" : "",
                    i % 2 === 1
                      ? "sm:border-l sm:border-cream/10 sm:pl-8 lg:pl-8"
                      : "sm:pr-8 lg:pr-0",
                    rowLg === 1 ? "lg:border-b-0" : "",
                    i === audiences.length - 1 ? "border-b-0" : "",
                  ].join(" ")}
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className="w-12 sm:w-14 flex-none font-display italic font-medium text-3xl sm:text-4xl text-cream/20 leading-none transition-colors duration-500 group-hover:text-gold-agulha/30"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display font-medium text-xl sm:text-2xl text-cream leading-tight">
                      {a.title}
                    </h3>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ————————————————————————————— DEPOIMENTOS ————————————————————————————— */}
      {testimonials.length > 0 && (
        <section className="bg-cream text-ink py-24 sm:py-32">
          <Container>
            <Reveal>
              <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-gold-deep">
                Depoimentos
              </p>
            </Reveal>
            <Reveal delay={80} y={16}>
              <h2 className="mt-4 mb-12 font-display font-medium text-3xl sm:text-5xl leading-[1.05]">
                O Que Nossos Clientes Dizem
              </h2>
            </Reveal>
            <TestimonialsSection />
          </Container>
        </section>
      )}

      {/* ═══════════════════════════════ FAQ — todas as perguntas ═══════════════════════════════ */}
      <section
        id="faq"
        className="bg-cream-deep text-ink py-24 sm:py-32 scroll-mt-20"
      >
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end mb-14 sm:mb-16">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-gold-deep">
                  Dúvidas frequentes
                </p>
              </Reveal>
              <Reveal delay={80} y={16}>
                <h2 className="mt-4 font-display text-3xl sm:text-5xl leading-[1.05] font-medium max-w-2xl">
                 Perguntas & Respostas
                </h2>
              </Reveal>
            </div>
          </div>

          <Reveal delay={120} y={16} className="max-w-4xl mx-auto">
            <Accordion items={faqItems.slice(0, 5)} />
            <div className="mt-10 text-center">
              <ButtonLink href="/faq" variant="secondary">
                Ver todas as perguntas
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ═══════════════════════════════ CONTATO — três canais ═══════════════════════════════ */}
      {SHOW_CONTACT_SECTION && (
        <section
          id="contato"
          className="relative isolate overflow-hidden bg-ink text-cream py-24 sm:py-32 scroll-mt-20"
        >
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(60% 45% at 15% 100%, rgba(228,196,104,0.08), transparent 70%), radial-gradient(50% 40% at 100% 0%, rgba(228,196,104,0.10), transparent 70%)",
          }}
        />
        <Container className="relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-gold-agulha">
                  Contato · Três canais
                </p>
              </Reveal>
              <Reveal delay={80} y={16}>
                <h2 className="mt-4 font-display text-3xl sm:text-5xl leading-[1.05] font-medium max-w-2xl">
                  Fala com a gente —{" "}
                  <span className="italic text-cream/60">quem responde é gente.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={160} className="lg:col-span-4 lg:text-right">
              <p className="text-sm text-cream/60 max-w-sm lg:ml-auto">
                Dúvida sobre pedido, produto ou parceria. Escolha o canal — todos vão parar
                na mesma caixa em Belo Horizonte.
              </p>
            </Reveal>
          </div>

          <ul className="mt-16 grid gap-0 md:grid-cols-3 border-t border-cream/10">
            {channels.map((c, i) => (
              <Reveal
                key={c.letter}
                delay={i * 100}
                y={16}
                as="li"
                className={`flex flex-col gap-5 py-10 md:py-14 border-b border-cream/10 ${
                  i > 0 ? "md:border-l md:pl-8" : ""
                } ${i < 2 ? "md:pr-8" : ""}`}
              >
                <div className="flex items-baseline gap-4">
                  <span
                    className="font-display italic font-medium text-4xl sm:text-5xl text-gold-agulha leading-none"
                    aria-hidden="true"
                  >
                    {c.letter}
                  </span>
                  <div>
                    <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-cream/65">
                      {c.kicker}
                    </p>
                    <p className="mt-2 font-display font-medium text-xl">{c.label}</p>
                  </div>
                </div>
                <p className="text-cream/70 text-sm leading-relaxed max-w-xs">{c.body}</p>
                <a
                  href={c.href}
                  className="mt-auto font-display italic text-lg text-cream border-b border-gold-agulha/30 pb-1 self-start hover:text-gold-agulha hover:border-gold-agulha transition-colors"
                >
                  {c.value}
                </a>
              </Reveal>
            ))}
          </ul>
          </Container>
        </section>
      )}

      {/* ————————————————————————————— CODA — CTA final ————————————————————————————— */}
      <section className="relative isolate overflow-hidden bg-ink text-cream py-28 sm:py-36">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(70% 55% at 80% 30%, rgba(228,196,104,0.14), transparent 65%), radial-gradient(50% 40% at 10% 100%, rgba(228,196,104,0.06), transparent 70%)",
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
        <Container className="relative">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16 lg:items-end">
            {/* coluna 1 — a coda, alinhada à esquerda, como fim de encarte */}
            <div className="lg:col-span-8">
              <Reveal>
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-gold-agulha">
                  Coda · {siteConfig.tagline}
                </p>
              </Reveal>
              <Reveal delay={80} y={18}>
                <h2 className="mt-6 font-display text-[1.7rem] sm:text-5xl lg:text-6xl font-medium leading-[1.08] tracking-tight">
                  <span className="block">Pelo preço de um disco,</span>
                  <span className="block italic text-cream/60">
                    você cuida da sua coleção inteira.
                  </span>
                </h2>
              </Reveal>
              <Reveal delay={180}>
                <p className="mt-8 max-w-xl text-cream/75 leading-relaxed">
                  <span className="text-gold-agulha">Comprou, ganhou!</span> Chaveiro retrô
                  exclusivo nos kits Premium e Completo.
                </p>
              </Reveal>
              <Reveal delay={220}>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <ButtonLink href="#produtos">Escolha seu kit</ButtonLink>
                  <Link
                    href="#como-funciona"
                    className="group inline-flex items-center gap-3 text-sm font-medium text-cream/90"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 transition-colors group-hover:border-gold-agulha group-hover:text-gold-agulha">
                      ▶
                    </span>
                    Ver as quatro etapas
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* coluna 2 — assinatura + créditos, como colofão de disco */}
            <Reveal delay={260} className="lg:col-span-4">
              <div className="border-t border-cream/15 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-cream/65">
                  Assinado
                </p>
                <p className="mt-3 font-display italic text-2xl text-gold-agulha leading-tight">
                  Vinil Vivo
                </p>
                <p className="mt-1 text-sm text-cream/60">
                  {siteConfig.city}
                </p>
                <dl className="mt-8 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-t border-cream/10 pt-3">
                    <dt className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-cream/65">
                      Envio
                    </dt>
                    <dd className="text-cream/80">Frete grátis · todo o Brasil</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-cream/10 pt-3">
                    <dt className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-cream/65">
                      Pagamento
                    </dt>
                    <dd className="text-cream/80">5% no Pix · até 6x</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-cream/10 pt-3">
                    <dt className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-cream/65">
                      Checkout
                    </dt>
                    <dd className="text-cream/80">Seguro pela Yampi</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

    </>
  );
}
