import type { Metadata } from "next";
import { siteConfig } from "@/lib/content/site";
import { Container } from "@/components/ui/Container";
import { WholesaleForm } from "@/components/forms/WholesaleForm";

export const metadata: Metadata = {
  title: "Revenda e Atacado",
  description: "Condições de atacado da Vinil Vivo para lojas de discos, sebos, selos e acervos.",
};

export default function RevendaPage() {
  return (
    <section className="bg-cream text-ink py-16 sm:py-24">
      <Container className="max-w-3xl">
        <p className="font-lab text-xs tracking-widest text-gold-deep uppercase mb-4">Para lojas, sebos e selos</p>
        <h1 className="font-display font-semibold text-4xl mb-4">Revenda e Atacado</h1>
        <p className="text-ink/70 mb-10 leading-relaxed">
          Disco limpo vende mais rápido e por um preço melhor — cliente que compra um disco
          chiado uma vez não volta. Trabalhamos com condições especiais de volume para lojas de
          discos, sebos, selos e acervos. Preencha o formulário abaixo e nosso time comercial
          entra em contato.
        </p>

        <div className="bg-ink text-cream rounded-2xl p-8 mb-10">
          <WholesaleForm />
        </div>

        <p className="text-sm text-ink/60">
          Prefere falar direto? Escreva para{" "}
          <a href={`mailto:${siteConfig.email}`} className="underline hover:text-gold-deep">
            {siteConfig.email}
          </a>{" "}
          ou chame no{" "}
          <a href={siteConfig.whatsappLink} className="underline hover:text-gold-deep">
            WhatsApp
          </a>
          .
        </p>
      </Container>
    </section>
  );
}
