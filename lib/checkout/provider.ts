import { products } from "@/lib/content/products";

export type CheckoutLineItem = {
  slug: string;
  quantity: number;
};

export type CheckoutResult = {
  /** "single": um único redirecionamento cobre o carrinho inteiro (checkout unificado real). */
  /** "multi-redirect": limitação atual do Yampi por link — um redirecionamento por SKU distinto. */
  mode: "single" | "multi-redirect";
  redirectUrls: string[];
  /** Link de checkout de cada produto (os links Yampi /r/CODIGO não contêm o slug). */
  redirects: { slug: string; url: string }[];
  note?: string;
};

/**
 * Camada de abstração de checkout. O front-end fala só com esta interface —
 * trocar Yampi por Nuvemshop/Shopify (ou pela API real do Yampi) no futuro
 * significa escrever uma nova classe aqui, sem tocar em CartDrawer, /carrinho
 * ou em qualquer componente de produto.
 */
export interface CheckoutProvider {
  readonly id: string;
  createCheckout(items: CheckoutLineItem[]): Promise<CheckoutResult>;
}

/**
 * Implementação atual (MVP): não existe checkout unificado real ainda, então
 * somamos manualmente os links de checkout Yampi já existentes por SKU.
 * Se o carrinho tiver mais de um produto distinto, não há como levar o
 * cliente a um único checkout — por isso o resultado é "multi-redirect" e a
 * UI precisa avisar que cada item é finalizado separadamente por enquanto.
 */
export class YampiLinkSumProvider implements CheckoutProvider {
  readonly id = "yampi-link-sum";

  async createCheckout(items: CheckoutLineItem[]): Promise<CheckoutResult> {
    const distinctSlugs = items.filter((i) => i.quantity > 0).map((i) => i.slug);

    const redirects = distinctSlugs.flatMap((slug) => {
      const url = products.find((p) => p.slug === slug)?.yampiCheckoutLink;
      return url ? [{ slug, url }] : [];
    });
    const redirectUrls = redirects.map((r) => r.url);

    if (redirectUrls.length <= 1) {
      return { mode: "single", redirectUrls, redirects };
    }

    return {
      mode: "multi-redirect",
      redirectUrls,
      redirects,
      note: "Seu carrinho tem mais de um produto. Por enquanto, cada um é finalizado em uma etapa separada — isso muda assim que o checkout unificado entrar no ar.",
    };
  }
}

export function getCheckoutProvider(): CheckoutProvider {
  return new YampiLinkSumProvider();
}
