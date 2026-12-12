import type { Metadata } from "next";
import { siteConfig } from "@/lib/content/site";
import { PolicyLayout } from "@/components/policy/PolicyLayout";

export const metadata: Metadata = {
  title: "Trocas e Devoluções",
  description: "Política de trocas e devoluções da Vinil Vivo.",
};

export default function TrocasDevolucoesPage() {
  return (
    <PolicyLayout title="Trocas e Devoluções" updatedAt="Agosto de 2026">
      <p>
        Esta política segue o Código de Defesa do Consumidor (Lei nº 8.078/1990), incluindo o
        direito de arrependimento previsto no Art. 49 para compras feitas fora do
        estabelecimento comercial (como e-commerce).
      </p>

      <h2>Direito de arrependimento (7 dias)</h2>
      <p>
        Você tem até 7 (sete) dias corridos, a contar do recebimento do produto, para desistir
        da compra sem precisar justificar o motivo. Nesse caso, o produto deve ser devolvido sem
        sinais de uso, na embalagem original, e o valor pago (incluindo frete) é reembolsado
        integralmente.
      </p>

      <h2>Troca por defeito</h2>
      <p>
        Se o produto chegar danificado ou apresentar defeito de fabricação, você tem até 30
        (trinta) dias corridos a contar do recebimento para solicitar troca ou reembolso, conforme
        Art. 26 do CDC.
      </p>

      <h2>Como solicitar</h2>
      <ul>
        <li>
          Envie um e-mail para{" "}
          <a href={`mailto:${siteConfig.email}`} className="underline hover:text-gold-deep">
            {siteConfig.email}
          </a>{" "}
          com número do pedido e motivo da troca/devolução.
        </li>
        <li>Aguarde a confirmação com as instruções de envio.</li>
        <li>O reembolso é processado em até 10 dias úteis após o recebimento do produto devolvido.</li>
      </ul>

      <h2>O que não é coberto</h2>
      <p>
        Produtos abertos e parcialmente utilizados só podem ser trocados em caso de defeito
        comprovado — não se aplica o arrependimento simples a frascos já abertos, por questões de
        higiene do produto.
      </p>
    </PolicyLayout>
  );
}
