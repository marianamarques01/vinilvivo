import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { BeforeAfterComparison } from "@/components/product/BeforeAfterComparison";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "A história da Vinil Vivo — nascida em Belo Horizonte, entre sebos e um acervo que cresceu rápido demais para caber numa prateleira só.",
};

/**
 * A página é escrita como uma reportagem editorial: manchete grande, olho,
 * marcas de tempo (colunas com anos) e um "hero visual" para o símbolo do
 * batimento-vira-agulha. Nada de card com logo dentro — o logo é o assunto.
 */
const chapters = [
  {
    year: "01",
    kicker: "O começo",
    title: "Belo Horizonte, entre sebos",
    body:
      "A Vinil Vivo nasceu de um acervo pessoal que cresceu rápido demais para caber numa prateleira só. A cada visita a sebo em Santa Tereza, no Barreiro, no Barro Preto, voltava para casa outro disco raro — e outra camada de poeira grudada no sulco de quem sabe quantas décadas.",
  },
  {
    year: "02",
    kicker: "O problema real",
    title: "Chiado não é característica do vinil",
    body:
      "Cuidar da coleção, na prática, quase sempre parava na capa. Discos eram passados com pano seco, guardados sujos, e o chiado virava 'característica do vinil' em vez do que realmente é: poeira e gordura acumuladas no sulco que ninguém tirou direito.",
  },
  {
    year: "03",
    kicker: "A fórmula",
    title: "pH neutro, sem improviso",
    body:
      "Testamos versões por meses — algumas atacavam o rótulo, outras deixavam película, outras cheiravam a farmácia. A que ficou é o Clean Pro: pH neutro, com agentes tensoativos de baixa espuma, álcool isopropílico de grau farmacêutico e aditivos antiestáticos. Limpa fundo nos sulcos sem deixar resíduo e sem agredir o disco.",
  },
  {
    year: "04",
    kicker: "Hoje",
    title: "De BH para todo o Brasil",
    body:
      "Vendemos para colecionadores, DJs, lojas e sebos em todo o país — mas seguimos operando a partir de Belo Horizonte, com o mesmo grupo pequeno testando cada lote e a mesma pergunta que começou tudo isso.",
  },
];

export default function SobrePage() {
  return (
    <>
      {/* ═══════════════════════ LOGO — o símbolo em destaque ═══════════════════════ */}
      <section className="bg-cream text-ink py-24 sm:py-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 lg:items-center">
            <Reveal className="lg:col-span-6">
              <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-gold-deep">
                O símbolo
              </p>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.08] font-medium">
                Um pulso e uma agulha,{" "}
                <span className="italic text-ink/50">na mesma linha.</span>
              </h2>
              <p className="mt-8 text-ink/75 leading-relaxed max-w-lg">
                O logo é a linha de um monitor cardíaco que sobe, vira o braço articulado
                de um toca-discos e termina apoiada no sulco de um disco. É o mesmo gesto
                lido de dois jeitos: batimento e ponto de leitura. Vida e som.
              </p>
              <p className="mt-4 text-ink/60 leading-relaxed max-w-lg text-sm">
                Batizamos o preto do rótulo de <em>preto sulco</em> e o dourado do produto
                de <em>dourado agulha</em>. Não são só nomes — são o que a marca cuida.
              </p>
            </Reveal>

            <Reveal delay={120} y={20} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-16 sm:px-12 sm:py-24">
                {/* vinheta dourada + grão para dar profundidade cinematográfica */}
                <div
                  className="pointer-events-none absolute inset-0"
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(65% 55% at 50% 45%, rgba(228,196,104,0.16), transparent 70%)",
                  }}
                />
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
                  aria-hidden="true"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4) 0.5px, transparent 1.5px)",
                    backgroundSize: "10px 10px",
                  }}
                />
                <Image
                  src="/brand/logo.svg"
                  alt="Logo Vinil Vivo: linha de batimento cardíaco que vira braço de toca-discos e termina sobre um disco de vinil"
                  width={1189}
                  height={393}
                  className="relative w-full max-w-md mx-auto h-auto"
                />
              </div>
              <p className="mt-4 text-center font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-ink/60">
                Batimento · braço · sulco
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ═══════════════════════ COMPARAÇÃO — antes e depois do uso ═══════════════════════ */}
      <section className="relative isolate overflow-hidden bg-ink text-cream py-24 sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(228,196,104,0.06) 20%, rgba(228,196,104,0.3) 50%, rgba(228,196,104,0.06) 80%, transparent 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-90"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(60% 45% at 90% 20%, rgba(228,196,104,0.08), transparent 70%), radial-gradient(50% 40% at 5% 90%, rgba(228,196,104,0.05), transparent 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 25%, rgba(255,255,255,0.5) 0.5px, transparent 1.5px), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.5) 0.5px, transparent 1.5px)",
            backgroundSize: "8px 8px, 12px 12px",
          }}
        />

        <Container className="relative">
          <Reveal>
            <div className="flex items-center gap-4 border-b border-cream/10 pb-6">
              <span className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-gold-agulha">
                Comparação
              </span>
              <span className="h-px flex-1 bg-cream/10" aria-hidden="true" />
              <span className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-cream/40">
                Antes ↔ Depois
              </span>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-16 lg:items-center">
            <div className="lg:col-span-5 relative">
              <Reveal>
                <p
                  className="font-display italic font-medium leading-none text-cream/10 text-[7rem] sm:text-[9rem] lg:text-[10rem] tracking-tight select-none pointer-events-none"
                  aria-hidden="true"
                >
                  01
                </p>
              </Reveal>
              <div className="-mt-8 sm:-mt-12 lg:-mt-16 relative">
                <Reveal delay={80}>
                  <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-gold-agulha">
                    O chiado que você ouve
                  </p>
                </Reveal>
                <Reveal delay={140} y={16}>
                  <h2 className="mt-6 font-display text-3xl sm:text-5xl leading-[1.05] font-medium max-w-xl">
                    antes da música começar
                    <br />
                    <span className="italic text-cream/50">não é parte dela.</span>
                  </h2>
                </Reveal>
                <Reveal delay={200}>
                  <div className="mt-8 h-px w-16 bg-gold-agulha" />
                </Reveal>
                <Reveal delay={240}>
                  <p className="mt-8 max-w-md text-cream/75 leading-relaxed">
                    A sujeira invisível se acumula nos sulcos ao longo do tempo. Ela distorce
                    o som, desgasta o disco e tira a vida da sua coleção.
                  </p>
                </Reveal>
                <Reveal delay={300}>
                  <p className="mt-8 font-display text-lg italic text-gold-agulha">
                    O Clean Pro remove sem agredir.
                  </p>
                  <p className="mt-1 text-sm text-cream/60">
                    Mais som. Mais detalhe. Mais emoção.
                  </p>
                </Reveal>

                <Reveal delay={360}>
                  <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-cream/10 pt-6 max-w-md">
                    <div>
                      <dt className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-cream/45">
                        Antes
                      </dt>
                      <dd className="mt-1 font-display italic text-lg text-cream/60 leading-tight">
                        Chiado, ruído, distorção
                      </dd>
                    </div>
                    <div>
                      <dt className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-gold-agulha/70">
                        Depois
                      </dt>
                      <dd className="mt-1 font-display italic text-lg text-gold-agulha leading-tight">
                        Silêncio, detalhe, presença
                      </dd>
                    </div>
                  </dl>
                </Reveal>
              </div>
            </div>

            <Reveal delay={220} y={20} className="lg:col-span-7">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-6 -z-10"
                  style={{
                    background:
                      "radial-gradient(60% 70% at 50% 50%, rgba(228,196,104,0.14), transparent 70%)",
                  }}
                />
                <div className="relative rounded-sm p-[1px] bg-gradient-to-br from-gold-agulha/40 via-cream/5 to-gold-agulha/20">
                  <div className="rounded-sm overflow-hidden bg-ink">
                    <BeforeAfterComparison
                      beforeImage="/products/vinyl-dirty.webp"
                      afterImage="/products/vinyl-clean.webp"
                      beforeAlt="Disco de vinil com poeira e resíduos acumulados no sulco, antes da limpeza"
                      afterAlt="Disco de vinil limpo, com sulco polido refletindo luz dourada, após uso do Clean Pro"
                      beforeLabel="Antes"
                      beforeSubLabel="Chiado e ruído"
                      afterLabel="Depois"
                      afterSubLabel="Som limpo e detalhado"
                      aspectRatio="16/9"
                    />
                  </div>
                </div>
                <p className="mt-6 flex items-center justify-center gap-3 font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-cream/65">
                  <span className="h-px w-6 bg-cream/25" aria-hidden="true" />
                  <span aria-hidden="true">←</span>
                  Arraste para comparar
                  <span aria-hidden="true">→</span>
                  <span className="h-px w-6 bg-cream/25" aria-hidden="true" />
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ═══════════════════════ CAPÍTULOS DA HISTÓRIA ═══════════════════════ */}
      <section className="bg-ink text-cream py-24 sm:py-32 relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(60% 45% at 90% 100%, rgba(228,196,104,0.10), transparent 70%)",
          }}
        />
        <Container className="relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-gold-agulha">
                  A história
                </p>
              </Reveal>
              <Reveal delay={80} y={16}>
                <h2 className="mt-4 font-display text-3xl sm:text-5xl leading-[1.05] font-medium max-w-2xl">
                  Quatro capítulos —{" "}
                  <span className="italic text-cream/50">nenhum inventado.</span>
                </h2>
              </Reveal>
            </div>
          </div>

          <div className="mt-20 sm:mt-24">
            {chapters.map((c, i) => (
              <Reveal
                key={c.year}
                delay={i * 100}
                y={20}
                className={`grid grid-cols-12 gap-6 lg:gap-10 items-start py-12 sm:py-16 ${
                  i === 0 ? "border-t border-cream/10" : ""
                } border-b border-cream/10`}
              >
                <div className="col-span-3 lg:col-span-2">
                  <p className="font-display italic font-medium leading-none text-cream/12 text-[4rem] sm:text-[5rem] lg:text-[6rem] tracking-tight">
                    {c.year}
                  </p>
                </div>
                <div className="col-span-9 lg:col-span-10 flex flex-col gap-4">
                  <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-gold-agulha">
                    {c.kicker}
                  </p>
                  <h3 className="font-display font-medium leading-[1.1] text-2xl sm:text-3xl lg:text-4xl max-w-3xl">
                    {c.title}
                  </h3>
                  <p className="text-cream/70 leading-relaxed max-w-2xl">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ═══════════════════════ BANNER — cuidar da coleção ═══════════════════════ */}
      <section className="bg-ink">
        <div className="relative mx-auto aspect-[1280/512] w-full max-w-[1600px]">
          <Image
            src="/brand/banner-cuidar-colecao.jpg"
            alt="Cuidar da sua coleção é preservar histórias, memórias e música — mulher limpando um disco de vinil com flanela"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* ═══════════════════════ COLOFÃO — pergunta que fecha ═══════════════════════ */}
      <section className="bg-cream text-ink py-24 sm:py-32">
        <Container className="text-center">
          <Reveal>
            <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.22em] text-gold-deep">
              A pergunta que começou tudo
            </p>
          </Reveal>
          <Reveal delay={100} y={18}>
            <p className="mt-8 font-display italic text-3xl sm:text-5xl lg:text-6xl font-medium max-w-3xl mx-auto leading-[1.08] text-ink">
              &ldquo;O disco que você está tocando agora está limpo de verdade,{" "}
              <span className="text-gold-deep">ou só parece estar?&rdquo;</span>
            </p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
              <ButtonLink href="/produtos">Conhecer os produtos</ButtonLink>
              <ButtonLink href="/como-funciona" variant="secondary">
                Ver como funciona
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
