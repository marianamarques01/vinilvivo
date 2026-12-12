import type { Metadata } from "next";
import { siteConfig } from "@/lib/content/site";
import { PolicyLayout } from "@/components/policy/PolicyLayout";

export const metadata: Metadata = {
  title: "Política de Entrega",
  description: "Prazos, custos e regiões de entrega da Vinil Vivo.",
};

export default function EntregaPage() {
  return (
    <PolicyLayout title="Política de Entrega" updatedAt="Agosto de 2026">
      <p>
        Enviamos para todo o Brasil via Correios e transportadoras parceiras. Os prazos abaixo são
        estimativas e começam a contar após a confirmação do pagamento.
      </p>

      <h2>Prazos estimados</h2>
      <ul>
        <li>Belo Horizonte e Região Metropolitana: 2 a 4 dias úteis.</li>
        <li>Sudeste: 3 a 7 dias úteis.</li>
        <li>Demais regiões do Brasil: 5 a 12 dias úteis.</li>
      </ul>

      <h2>Frete</h2>
      <p>
        O valor do frete é calculado no carrinho a partir do CEP de entrega e do peso/volume dos
        itens escolhidos, antes da finalização da compra.
      </p>

      <h2>Rastreamento</h2>
      <p>
        Assim que o pedido é despachado, você recebe o código de rastreio por e-mail para
        acompanhar a entrega.
      </p>

      <h2>Pedidos não entregues</h2>
      <p>
        Se um pedido retornar por endereço incorreto ou ausência de retirada, entraremos em
        contato para reenvio — o novo frete pode ser cobrado, dependendo do motivo do retorno.
      </p>

      <h2>Dúvidas</h2>
      <p>
        Fale com a gente em{" "}
        <a href={`mailto:${siteConfig.email}`} className="underline hover:text-gold-deep">
          {siteConfig.email}
        </a>{" "}
        para qualquer questão sobre seu envio.
      </p>
    </PolicyLayout>
  );
}
