import type { Metadata } from "next";
import { siteConfig } from "@/lib/content/site";
import { PolicyLayout } from "@/components/policy/PolicyLayout";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como a Vinil Vivo coleta, usa e protege seus dados pessoais.",
};

export default function PrivacidadePage() {
  return (
    <PolicyLayout title="Política de Privacidade" updatedAt="Agosto de 2026">
      <p>
        Esta política descreve como {siteConfig.legalName} ({siteConfig.name}) trata dados
        pessoais em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).
      </p>

      <h2>Quais dados coletamos</h2>
      <ul>
        <li>Dados de identificação e contato (nome, e-mail, telefone) fornecidos em formulários.</li>
        <li>Dados de pedido e endereço, quando você realiza uma compra.</li>
        <li>Dados de navegação (cookies e analytics) para melhorar o site.</li>
      </ul>

      <h2>Para que usamos</h2>
      <ul>
        <li>Processar e entregar pedidos.</li>
        <li>Responder mensagens de contato e formulários de atacado.</li>
        <li>Enviar comunicações de marketing, apenas com seu consentimento (newsletter).</li>
        <li>Cumprir obrigações legais e fiscais.</li>
      </ul>

      <h2>Compartilhamento</h2>
      <p>
        Compartilhamos dados apenas com prestadores de serviço necessários à operação (ex:
        processador de pagamento, transportadora) e nunca vendemos dados pessoais a terceiros.
      </p>

      <h2>Seus direitos</h2>
      <p>
        Você pode solicitar acesso, correção, exclusão ou portabilidade dos seus dados a qualquer
        momento, escrevendo para{" "}
        <a href={`mailto:${siteConfig.email}`} className="underline hover:text-gold-deep">
          {siteConfig.email}
        </a>
        .
      </p>

      <h2>Cookies</h2>
      <p>
        Usamos cookies essenciais ao funcionamento do site (como o carrinho de compras) e, quando
        aplicável, cookies de análise de audiência. Você pode gerenciar preferências de cookies
        no seu navegador a qualquer momento.
      </p>
    </PolicyLayout>
  );
}
