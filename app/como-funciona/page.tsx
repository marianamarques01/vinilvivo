import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { KIT_STEPS } from "@/lib/content/products";
import { Reveal } from "@/components/ui/Reveal";
import {
  IconMolecule,
  IconDropEvap,
  IconYield,
} from "@/components/ui/FeatureIcons";

export const metadata: Metadata = {
  title: "Como Funciona",
  description:
    "Quatro etapas, disco pronto para tocar: pré-limpeza, Vinil Vivo Clean Pro em ação, enxágue e brilho, cuidado com a agulha.",
};

/**
 * As quatro etapas oficiais da rotina Vinil Vivo — texto vindo de
 * lib/content/products.ts (KIT_STEPS), para a home, esta página e a
 * página de cada kit dizerem exatamente a mesma coisa.
 */
const movements = [
  { id: "pre", kicker: "Etapa 1", title: "Pré-limpeza", detail: "Flanela preta 150 GSM · pincel antiestático · flanela cinza 170 GSM" },
  { id: "acao", kicker: "Etapa 2", title: "Vinil Vivo Clean Pro em Ação", detail: "4 a 6 jatos · 1 min · pincel · 2 min · flanela amarela 200 GSM" },
  { id: "enxague", kicker: "Etapa 3", title: "Enxágue e Brilho", detail: "4 a 6 jatos de Enxágue · 1 min · flanela 600 GSM" },
  { id: "agulha", kicker: "Etapa 4", title: "Cuidado Com a Agulha", detail: "Escova Stylus, com movimentos suaves" },
].map((m, i) => ({
  ...m,
  body: KIT_STEPS[i].slice(KIT_STEPS[i].indexOf("—") + 2).replace(/^./, (c) => c.toUpperCase()),
}));

const featuresCopy = [
  {
    id: "tensoativos",
    kicker: "01 · Agentes Tensoativos de Precisão",
    title: "Penetram profundamente nos sulcos sem deixar resíduos",
    body:
      "Agentes tensoativos de baixa espuma alcançam a sujeira presa no fundo dos sulcos — poeira, fungos, mofo e gordura que a lavagem apenas com água corrente não consegue alcançar.",
    Icon: IconMolecule,
  },
  {
    id: "alcool",
    kicker: "02 · Álcool Isopropílico Farmacêutico",
    title: "Dissolve óleos e impurezas sem agredir o vinil",
    body:
      "Álcool isopropílico de grau farmacêutico, combinado na medida certa com água desmineralizada, dissolve óleos e marcas de manuseio preservando a integridade física do disco.",
    Icon: IconDropEvap,
  },
  {
    id: "antiestatico",
    kicker: "03 · Aditivos Antiestáticos",
    title: "Reduzem a atração de poeira após a limpeza",
    body:
      "Um agente volátil antiestático e um composto fungicida completam a fórmula: o disco sai limpo e continua limpo por mais tempo.",
    Icon: IconYield,
  },
  {
    id: "ph",
    kicker: "04 · pH Neutro e Seguro",
    title: "Compatível com todos os tipos de vinil e equipamentos",
    body:
      "Fórmula 100% segura: preserva completamente a integridade física do disco enquanto restaura sua performance sonora original. Não recomendado para discos de goma-laca/78 rpm.",
    Icon: IconMolecule,
  },
] as const;

const donts = [
  {
    title: "Álcool puro e produtos caseiros",
    body: "Sem a formulação e a diluição certas, ressecam o vinil e deixam resíduo no sulco. O que parece limpeza profunda é desgaste acelerado.",
  },
  {
    title: "Panos de algodão ou toalha",
    body: "Soltam fiapos que ficam presos no sulco. Você tira uma sujeira e coloca outra, mais difícil de ver e igualmente ruidosa.",
  },
  {
    title: "Guardar o disco úmido",
    body: "A capa interna retém umidade e cria ambiente para mofo. Nenhum spray reverte disco embolorado — só evita.",
  },
  {
    title: "Esperar milagre em risco físico",
    body: "Limpeza amortece o chiado por sujeira. Chiado por arranhão ou agulha gasta é dano mecânico — outro problema, outra conversa.",
  },
];

export default function ComoFuncionaPage() {
  return (
    <>
      {/* ═══════════════════════ POR QUE FUNCIONA (3 razões, showroom editorial) ═══════════════════════ */}
      <section className="relative bg-ink text-cream py-24 sm:py-32 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(60% 45% at 85% 0%, rgba(228,196,104,0.14), transparent 70%), radial-gradient(50% 40% at 0% 100%, rgba(228,196,104,0.06), transparent 70%)",
          }}
        />
        <Container className="relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-gold-agulha">
                  A tecnologia da fórmula
                </p>
              </Reveal>
              <Reveal delay={80} y={16}>
                <h2 className="mt-4 font-display text-3xl sm:text-5xl leading-[1.05] font-medium max-w-2xl">
                  Limpeza Segura e Profunda
                  <br />
                  <span className="text-cream/50 italic">nos Sulcos do Vinil.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={160} className="lg:col-span-4 lg:text-right">
              <p className="text-cream/60 text-sm max-w-sm lg:ml-auto">
                Mesmo discos aparentemente limpos acumulam resíduos microscópicos dentro dos
                sulcos que, com o tempo, vão formando crostas cada vez mais difíceis de remover.
              </p>
            </Reveal>
          </div>

          <div className="mt-20 sm:mt-24">
            {featuresCopy.map((f, i) => (
              <Reveal
                key={f.id}
                delay={i * 120}
                y={24}
                className={`group grid grid-cols-12 gap-6 lg:gap-10 items-start py-14 sm:py-20 ${
                  i === 0 ? "" : "border-t border-cream/10"
                }`}
              >
                <div className="col-span-4 sm:col-span-3 lg:col-span-3">
                  <p className="font-display italic font-medium leading-none text-cream/12 text-[6rem] sm:text-[8rem] lg:text-[11rem] tracking-tight transition-colors duration-500 group-hover:text-gold-agulha/25">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                </div>

                <div className="col-span-8 sm:col-span-3 lg:col-span-3 flex flex-col gap-6">
                  <div className="text-gold-agulha transition-transform duration-500 ease-out group-hover:-translate-y-1">
                    <f.Icon className="h-20 w-20 sm:h-24 sm:w-24" />
                  </div>
                  <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-cream/60">
                    {f.kicker}
                  </p>
                </div>

                <div className="col-span-12 sm:col-span-6 lg:col-span-6 flex flex-col gap-6">
                  <h3 className="font-display font-medium leading-[1.08] text-2xl sm:text-3xl lg:text-4xl max-w-xl">
                    {f.title}
                  </h3>
                  <p className="text-cream/70 leading-relaxed max-w-lg">{f.body}</p>

                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ═══════════════════════ OS CINCO MOVIMENTOS ═══════════════════════ */}
      <section className="bg-cream text-ink py-24 sm:py-32">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-gold-deep">
                  Como funciona
                </p>
              </Reveal>
              <Reveal delay={80} y={16}>
                <h2 className="mt-4 font-display text-3xl sm:text-5xl leading-[1.05] font-medium max-w-2xl">
                  Quatro etapas.{" "}
                  <span className="italic text-ink/50">Disco pronto para tocar.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={160} className="lg:col-span-4 lg:text-right">
              <p className="text-sm text-ink/60 max-w-sm lg:ml-auto">
                Vinil Vivo Clean Pro foi desenvolvido para realizar a limpeza principal dos discos
                de vinil, atuando na remoção de poeira, fungos, mofos, gordura e outras impurezas
                acumuladas nos sulcos.
              </p>
            </Reveal>
          </div>

          {/*
           * Timeline editorial. Cada linha:
           *   col 1–3  → Nº grande italic + timecode monospace
           *   col 4–12 → kicker mono, título serif, corpo, detalhe italic gold
           * Hairline horizontal entre linhas. Zero cards, zero container secundário.
           */}
          <ol className="mt-20 sm:mt-24">
            {movements.map((m, i) => (
              <Reveal
                key={m.id}
                delay={i * 80}
                y={24}
                className={`group grid grid-cols-12 gap-6 lg:gap-10 items-start py-12 sm:py-16 ${
                  i === 0 ? "border-t border-ink/10" : ""
                } border-b border-ink/10`}
              >
                {/* Numeral + timecode */}
                <li className="col-span-4 sm:col-span-3 lg:col-span-3 list-none">
                  <p className="font-display italic font-medium leading-none text-ink/10 text-[5.5rem] sm:text-[7rem] lg:text-[9rem] tracking-tight transition-colors duration-500 group-hover:text-gold-deep/25">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                </li>

                {/* Conteúdo do movimento */}
                <div className="col-span-8 sm:col-span-9 lg:col-span-9 flex flex-col gap-4">
                  <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-gold-deep">
                    {m.kicker}
                  </p>
                  <h3 className="font-display font-medium leading-[1.1] text-2xl sm:text-3xl lg:text-4xl max-w-2xl">
                    {m.title}
                  </h3>
                  <p className="text-ink/70 leading-relaxed max-w-2xl">{m.body}</p>
                  <p className="mt-2 font-display italic text-gold-deep text-base sm:text-lg max-w-xl">
                    — {m.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
          <p className="mt-8 text-sm italic text-ink/55">
            Alguns itens são fornecidos com exclusividade no Kit Premium.
          </p>
        </Container>
      </section>

      {/* ═══════════════════════ O QUE EVITAR — anti-manifesto ═══════════════════════ */}
      <section className="relative isolate overflow-hidden bg-ink text-cream py-24 sm:py-32">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(65% 50% at 10% 100%, rgba(180,72,45,0.10), transparent 65%), radial-gradient(50% 40% at 100% 0%, rgba(228,196,104,0.06), transparent 70%)",
          }}
        />
        <Container className="relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-error-bright">
                  O que evitar
                </p>
              </Reveal>
              <Reveal delay={80} y={16}>
                <h2 className="mt-4 font-display text-3xl sm:text-5xl leading-[1.05] font-medium max-w-2xl">
                  Quatro hábitos que arruinam
                  <br />
                  <span className="italic text-cream/50">mais coleção que qualquer arranhão.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={160} className="lg:col-span-4 lg:text-right">
              <p className="text-sm text-cream/60 max-w-sm lg:ml-auto">
                Ditas aqui na ordem em que aparecem na vida real — dos erros mais comuns aos que
                deixam o dono mais frustrado.
              </p>
            </Reveal>
          </div>

          <ul className="mt-16 grid gap-0 sm:gap-0 sm:grid-cols-2">
            {donts.map((d, i) => (
              <Reveal
                key={d.title}
                delay={200 + i * 80}
                y={16}
                as="li"
                className={`flex gap-6 border-cream/10 py-8 sm:py-10 ${
                  i < 2 ? "border-b" : "sm:border-b-0 border-b"
                } ${i % 2 === 0 ? "sm:pr-8 sm:border-r" : "sm:pl-8"} ${
                  i === donts.length - 1 ? "border-b-0" : ""
                }`}
              >
                <span className="flex-none">
                  <span
                    className="font-display italic font-medium text-3xl sm:text-4xl text-error-bright leading-none"
                    aria-hidden="true"
                  >
                    ✕
                  </span>
                  <span className="sr-only">Não faça:</span>
                </span>
                <div>
                  <h3 className="font-display font-medium text-xl sm:text-2xl leading-tight">
                    {d.title}
                  </h3>
                  <p className="mt-3 text-cream/70 leading-relaxed text-sm sm:text-base max-w-md">
                    {d.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* ═══════════════════════ CTA FINAL ═══════════════════════ */}
      <section className="bg-cream text-ink py-24 sm:py-28">
        <Container className="text-center">
          <Reveal>
            <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-gold-deep">
              Pronto para começar
            </p>
          </Reveal>
          <Reveal delay={100} y={16}>
            <h2 className="mt-6 font-display text-3xl sm:text-5xl font-medium max-w-2xl mx-auto leading-[1.08]">
              Seu Vinil Novo de Novo.
              <br />
              <span className="italic text-ink/50">Escolha seu kit.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <ButtonLink href="/produtos">Escolha seu kit</ButtonLink>
              <ButtonLink href="/faq" variant="secondary">
                Ainda tenho dúvidas
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
