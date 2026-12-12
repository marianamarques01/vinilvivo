import type { Metadata } from "next";
import { siteConfig } from "@/lib/content/site";
import { PolicyLayout } from "@/components/policy/PolicyLayout";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Termos de uso do site e da loja Vinil Vivo.",
};

export default function TermosPage() {
  return (
    <PolicyLayout title="Termos de Uso" updatedAt="Agosto de 2026">
      <p>
        Ao acessar e usar o site {siteConfig.url}, operado por {siteConfig.legalName}, você
        concorda com os termos descritos abaixo.
      </p>

      <h2>Uso do site</h2>
      <p>
        O conteúdo deste site (textos, imagens, marca e identidade visual) é de propriedade da
        Vinil Vivo ou licenciado para uso, e não pode ser reproduzido sem autorização prévia.
      </p>

      <h2>Compras</h2>
      <p>
        Preços e disponibilidade de produtos estão sujeitos a alteração sem aviso prévio. Ao
        finalizar uma compra, você confirma que as informações fornecidas (endereço, dados de
        contato) são verdadeiras.
      </p>

      <h2>Uso do produto</h2>
      <p>
        O Vinil Vivo Clean Pro é um produto de limpeza para uso doméstico e comercial em discos
        de vinil, conforme instruções descritas em cada página de produto. A empresa não se
        responsabiliza por danos decorrentes de uso fora das instruções recomendadas.
      </p>

      <h2>Limitação de responsabilidade</h2>
      <p>
        Fazemos o possível para manter as informações deste site precisas e atualizadas, mas não
        garantimos ausência total de erros. Em caso de divergência entre o site e a confirmação
        do pedido, prevalece a confirmação enviada por e-mail.
      </p>

      <h2>Contato</h2>
      <p>
        Dúvidas sobre estes termos podem ser enviadas para{" "}
        <a href={`mailto:${siteConfig.email}`} className="underline hover:text-gold-deep">
          {siteConfig.email}
        </a>
        .
      </p>
    </PolicyLayout>
  );
}
