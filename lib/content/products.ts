export type ProductImage = {
  src: string;
  alt: string;
  caption: string;
};

export type ProductSpec = {
  label: string;
  value: string;
};

export type Product = {
  slug: string;
  name: string;
  shortName: string;
  ctaLabel: string;
  category: "kit" | "acessorio";
  price: number;
  compareAtPrice?: number;
  volume: string;
  tagline: string;
  shortDescription: string;
  description: string[];
  images: ProductImage[];
  specs: ProductSpec[];
  howToUse: string[];
  /** Observação exibida abaixo do modo de uso (ex: itens exclusivos do Premium). */
  howToUseNote?: string;
  includes?: string[];
  idealFor: string[];
  guarantee: string;
  /** Condição de frete exibida no card e na página do produto. */
  shipping: string;
  /** Selo discreto exibido no card de produto (ex: "Mais vendido", "Novo"). Opcional. */
  badge?: string;
  /** Marca este SKU como o principal na grade da home — recebe o tile largo do showroom. */
  featured?: boolean;
  /** Link de checkout Yampi existente por SKU — somado manualmente no carrinho mock até a migração para checkout unificado. */
  yampiCheckoutLink: string;
};

export const KIT_STEPS: string[] = [
  "Pré-limpeza — apoie o disco na flanela preta 150 GSM. Remova a poeira com o pincel antiestático longo. Passe a flanela cinza 170 GSM no sentido dos sulcos.",
  "Vinil Vivo Clean Pro em ação — borrife 4 a 6 jatos do Clean Pro Spray. Aguarde 1 minuto. Espalhe com o pincel, acompanhando os sulcos. Aguarde mais 2 minutos. Passe a flanela amarela 200 GSM para remover a sujeira.",
  "Enxágue e brilho — borrife 4 a 6 jatos de Vinil Vivo Enxágue. Aguarde 1 minuto. Finalize com a flanela 600 GSM, para secagem, brilho e acabamento.",
  "Cuidado com a agulha — use a Escova Stylus, com movimentos suaves, para remover partículas da agulha. Pronto. Seu vinil está limpo e pronto para tocar.",
];

const KIT_NOTE = "Alguns itens são fornecidos com exclusividade no Kit Premium.";
const FREE_SHIPPING = "Frete grátis para todo o Brasil";
const GUARANTEE = "7 dias para troca";
/** Links de compra da Yampi (um por produto, conferidos no checkout em 12/12/2026). */
const YAMPI = "https://vinil-vivo.pay.yampi.com.br/r";

const PLASTICOS_DESCRIPTION =
  "Os Plásticos de Proteção Vinil Vivo ajudam a preservar discos, capas e encartes contra poeira, umidade e marcas de manuseio. O kit inclui plásticos internos e externos de densidade 0,15, em material antiestático, com acabamento premium e fundos arredondados.";

const PLASTICOS_SPECS: ProductSpec[] = [
  { label: "densidade", value: "0,15" },
  { label: "material", value: "antiestático" },
  { label: "acabamento", value: "premium, fundos arredondados" },
];

export const products: Product[] = [
  // ——————————————————————————— KITS ———————————————————————————
  {
    slug: "kit-cuidado-premium",
    name: "Vinil Vivo — Kit Cuidado Premium",
    shortName: "Kit Cuidado Premium",
    ctaLabel: "Comprar o Kit Premium",
    category: "kit",
    price: 249.9,
    volume: "Disco + agulha",
    tagline: "Limpeza completa e proteção máxima para seus discos.",
    shortDescription:
      "Disco + agulha. Dobro de solução + escova de agulha + 7 flanelas, em caixa rígida com fechamento magnético.",
    description: [
      "A rotina completa de cuidado: limpeza profunda do disco e da agulha, com o dobro de solução e todas as flanelas de microfibra para cada etapa.",
      "Vem em caixa rígida com fechamento magnético e acompanha o brinde chaveiro retrô Vinil Vivo. O presente ideal para quem ama discos de vinil.",
    ],
    images: [
      {
        src: "/products/kit-cuidado-premium.jpg",
        alt: "Kit Cuidado Premium Vinil Vivo em caixa rígida: 2 sprays Clean Pro, 2 enxaguantes, 7 flanelas de microfibra, pincel antiestático, escova stylus e chaveiro retrô",
        caption: "Kit Cuidado Premium",
      },
      {
        src: "/brand/ambiente-kit.jpg",
        alt: "Frascos Vinil Vivo Clean Pro e Enxágue Final com flanelas, pincel e escova stylus sobre um disco de vinil, em uma sala com toca-discos",
        caption: "Clean Pro + Enxágue Final em uso",
      },
    ],
    specs: [
      { label: "solução", value: "2x Clean Pro 100 ml + 2x Enxaguante 100 ml" },
      { label: "flanelas", value: "7 (150, 170, 200 e 600 GSM)" },
      { label: "embalagem", value: "caixa rígida com fechamento magnético" },
    ],
    howToUse: KIT_STEPS,
    includes: [
      "2 Frascos Clean Pro 100 ml",
      "2 Frascos Enxaguante 100 ml",
      "1 Pincel Antiestático longo",
      "1 Escova Stylus para Limpeza da Agulha",
      "7 flanelas de Microfibra (150, 170, 200 e 600 GSM)",
      "Brinde: chaveiro retrô Vinil Vivo",
      "Caixa rígida com fechamento magnético",
    ],
    idealFor: ["Disco + agulha", "Colecionadores", "Presente de Natal"],
    guarantee: GUARANTEE,
    shipping: FREE_SHIPPING,
    badge: "Mais completo",
    featured: true,
    yampiCheckoutLink: `${YAMPI}/HPXZGVZ8TC`,
  },
  {
    slug: "kit-cuidado-completo",
    name: "Vinil Vivo — Kit Cuidado Completo",
    shortName: "Kit Cuidado Completo",
    ctaLabel: "Comprar o Kit Completo",
    category: "kit",
    price: 149.9,
    volume: "Disco",
    tagline: "Limpeza eficiente, cuidado e proteção para seus discos.",
    shortDescription:
      "Clean Pro + Enxaguante + pincel antiestático longo + 3 flanelas de microfibra. Brinde: chaveiro retrô.",
    description: [
      "Tudo o que você precisa para a limpeza principal dos seus discos: solução Clean Pro, enxaguante, pincel antiestático e flanelas de microfibra.",
      "Acompanha o brinde chaveiro retrô Vinil Vivo, em caixa de papel cartão triplex.",
    ],
    images: [
      {
        src: "/products/kit-cuidado-completo.jpg",
        alt: "Kit Cuidado Completo Vinil Vivo: spray Clean Pro, enxágue, 3 flanelas de microfibra, pincel antiestático e chaveiro retrô",
        caption: "Kit Cuidado Completo",
      },
    ],
    specs: [
      { label: "solução", value: "1x Clean Pro 100 ml + 1x Enxaguante 100 ml" },
      { label: "flanelas", value: "3 (170 e 200 GSM)" },
      { label: "embalagem", value: "caixa em papel cartão triplex" },
    ],
    howToUse: KIT_STEPS,
    howToUseNote: KIT_NOTE,
    includes: [
      "1 Frasco Clean Pro 100 ml",
      "1 Frasco Enxaguante 100 ml",
      "1 Pincel Antiestático longo",
      "3 flanelas de Microfibra (170 e 200 GSM)",
      "Brinde: chaveiro retrô Vinil Vivo",
      "Caixa em papel cartão triplex",
    ],
    idealFor: ["Rotina de limpeza", "Colecionadores", "Presente de Natal"],
    guarantee: GUARANTEE,
    shipping: FREE_SHIPPING,
    yampiCheckoutLink: `${YAMPI}/Q0JK578BRW`,
  },
  {
    slug: "kit-cuidado-basico",
    name: "Vinil Vivo — Kit Cuidado Básico",
    shortName: "Kit Cuidado Básico",
    ctaLabel: "Comprar o Kit Básico",
    category: "kit",
    price: 89.9,
    volume: "Solução",
    tagline: "O essencial para a limpeza e conservação dos seus discos.",
    shortDescription:
      "1 Clean Pro 100 ml (solução de limpeza profunda) + 1 Enxaguante 100 ml (água deionizada para enxágue).",
    description: [
      "O essencial: a solução de limpeza profunda Vinil Vivo Clean Pro e o Enxaguante de água deionizada, em caixa de papel cartão triplex.",
      "Frete grátis para todo o Brasil em pedidos de 2 unidades ou mais.",
    ],
    images: [
      {
        src: "/products/kit-cuidado-basico.jpg",
        alt: "Kit Cuidado Básico Vinil Vivo: 1 spray Clean Pro 100 ml e 1 enxágue 100 ml de água deionizada",
        caption: "Kit Cuidado Básico",
      },
      {
        src: "/brand/hero-spray-toca-discos.jpg",
        alt: "Frasco Vinil Vivo Clean Pro 100 ml ao lado de um toca-discos",
        caption: "Vinil Vivo Clean Pro 100 ml",
      },
    ],
    specs: [
      { label: "solução", value: "1x Clean Pro 100 ml + 1x Enxaguante 100 ml" },
      { label: "enxaguante", value: "água deionizada" },
      { label: "embalagem", value: "caixa em papel cartão triplex" },
    ],
    howToUse: KIT_STEPS,
    howToUseNote: KIT_NOTE,
    includes: [
      "1 Frasco Clean Pro 100 ml — solução de limpeza profunda",
      "1 Frasco Enxaguante 100 ml — água deionizada para enxágue",
      "Caixa em papel cartão triplex",
    ],
    idealFor: ["Primeira compra", "Reposição de solução"],
    guarantee: GUARANTEE,
    shipping: "Frete grátis para todo o Brasil para pedidos de 2 unidades ou mais",
    yampiCheckoutLink: `${YAMPI}/F8ZX5XPIFK`,
  },

  // ——————————————————————————— ACESSÓRIOS ———————————————————————————
  {
    slug: "balanca-de-precisao",
    name: "Balança de Precisão para Agulha",
    shortName: "Balança de Precisão para Agulha",
    ctaLabel: "Comprar a Balança",
    category: "acessorio",
    price: 149.9,
    volume: "",
    tagline: "Medição precisa. Preserva sua agulha. Ajuste ideal de rastreamento.",
    shortDescription:
      "Ajuda a ajustar com precisão a força de apoio da agulha, favorecendo uma reprodução equilibrada e o cuidado com seus discos.",
    description: [
      "Ajuda a ajustar com precisão a força de apoio da agulha, favorecendo uma reprodução equilibrada e o cuidado com seus discos.",
    ],
    images: [
      {
        src: "/products/balanca-de-precisao.jpg",
        alt: "Balança de Precisão para Agulha Vinil Vivo com visor digital e estojo de proteção",
        caption: "Balança de Precisão para Agulha",
      },
    ],
    specs: [],
    howToUse: [],
    includes: [
      "1 Balança de Precisão para Calibragem da Agulha",
      "1 Estojo para Proteção",
      "1 Conjunto de Baterias",
    ],
    idealFor: ["Medição precisa", "Preserva sua agulha", "Ajuste ideal de rastreamento"],
    guarantee: GUARANTEE,
    shipping: FREE_SHIPPING,
    yampiCheckoutLink: `${YAMPI}/S3POZY1885`,
  },
  {
    slug: "kit-limpeza-viagem",
    name: "Kit de Limpeza para Viagem",
    shortName: "Kit de Limpeza para Viagem",
    ctaLabel: "Comprar o Kit Viagem",
    category: "acessorio",
    price: 119.9,
    volume: "",
    tagline: "Compacto e prático.",
    shortDescription:
      "Compacto e fácil de levar: acessórios para limpar discos e agulha, além de um estojo com removedor antiestático de poeira.",
    description: [
      "Compacto e fácil de levar, o kit reúne acessórios para limpar discos de vinil e a agulha, além de um estojo com removedor antiestático de poeira.",
      "Ideal para viagens, feiras e eventos.",
    ],
    images: [
      {
        src: "/products/kit-limpeza-viagem.jpg",
        alt: "Kit de Limpeza para Viagem Vinil Vivo: estojo com removedor antiestático, escova stylus e escova antiestática para discos",
        caption: "Kit de Limpeza para Viagem",
      },
    ],
    specs: [],
    howToUse: [],
    includes: [
      "1 Escova Antiestática para Limpeza de Discos de Vinil",
      "1 Escova Stylus para Limpeza de Agulha",
      "1 Estojo com Removedor Antiestático de Poeira",
    ],
    idealFor: ["Viagens", "Feiras", "Eventos"],
    guarantee: GUARANTEE,
    shipping: FREE_SHIPPING,
    yampiCheckoutLink: `${YAMPI}/S9711BCSU7`,
  },
  {
    slug: "plasticos-simples-e-duplo",
    name: "Plásticos de Proteção — Álbum Simples + Álbum Duplo",
    shortName: "Plásticos de Proteção · Simples + Duplo",
    ctaLabel: "Comprar os Plásticos",
    category: "acessorio",
    price: 219.9,
    volume: "",
    tagline: "Proteção para discos, capas e encartes.",
    shortDescription:
      "40 plásticos internos + 40 externos, densidade 0,15, antiestáticos, com acabamento premium e fundos arredondados.",
    description: [PLASTICOS_DESCRIPTION],
    images: [
      {
        src: "/products/plasticos-simples-e-duplo.jpg",
        alt: "Plásticos de Proteção Vinil Vivo para álbum simples e duplo",
        caption: "Plásticos de Proteção — Álbum Simples + Álbum Duplo",
      },
    ],
    specs: PLASTICOS_SPECS,
    howToUse: [],
    includes: ["40 Plásticos Internos", "40 Plásticos Externos"],
    idealFor: ["Álbum simples", "Álbum duplo (gatefold)"],
    guarantee: GUARANTEE,
    shipping: FREE_SHIPPING,
    yampiCheckoutLink: `${YAMPI}/BAMRBCJASS`,
  },
  {
    slug: "plasticos-album-simples",
    name: "Plásticos de Proteção — Álbum Simples",
    shortName: "Plásticos de Proteção · Álbum Simples",
    ctaLabel: "Comprar os Plásticos",
    category: "acessorio",
    price: 119.9,
    volume: "",
    tagline: "Proteção para discos, capas e encartes.",
    shortDescription:
      "25 plásticos internos + 25 externos, densidade 0,15, antiestáticos, com acabamento premium e fundos arredondados.",
    description: [PLASTICOS_DESCRIPTION],
    images: [
      {
        src: "/products/plasticos-album-simples.jpg",
        alt: "Plásticos de Proteção Vinil Vivo para álbum simples",
        caption: "Plásticos de Proteção — Álbum Simples",
      },
    ],
    specs: PLASTICOS_SPECS,
    howToUse: [],
    includes: ["25 Plásticos Internos", "25 Plásticos Externos"],
    idealFor: ["Álbum simples"],
    guarantee: GUARANTEE,
    shipping: FREE_SHIPPING,
    yampiCheckoutLink: `${YAMPI}/8A2MN3IXQY`,
  },
  {
    slug: "plasticos-album-duplo",
    name: "Plásticos de Proteção — Álbum Duplo (Gatefold)",
    shortName: "Plásticos de Proteção · Álbum Duplo",
    ctaLabel: "Comprar os Plásticos",
    category: "acessorio",
    price: 119.9,
    volume: "",
    tagline: "Proteção para discos, capas e encartes.",
    shortDescription:
      "15 plásticos internos + 15 externos para álbum duplo (gatefold), densidade 0,15, antiestáticos.",
    description: [PLASTICOS_DESCRIPTION],
    images: [
      {
        src: "/products/plasticos-album-duplo.jpg",
        alt: "Plásticos de Proteção Vinil Vivo para álbum duplo gatefold",
        caption: "Plásticos de Proteção — Álbum Duplo (Gatefold)",
      },
    ],
    specs: PLASTICOS_SPECS,
    howToUse: [],
    includes: ["15 Plásticos Internos", "15 Plásticos Externos"],
    idealFor: ["Álbum duplo (gatefold)"],
    guarantee: GUARANTEE,
    shipping: FREE_SHIPPING,
    yampiCheckoutLink: `${YAMPI}/RYN92C6B09`,
  },
];

export const kits = products.filter((p) => p.category === "kit");
export const accessories = products.filter((p) => p.category === "acessorio");

export function categoryLabel(product: Product): string {
  return product.category === "kit" ? "Kit" : "Acessório";
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/**
 * Tabela comparativa dos kits — uma linha por item, um valor por kit
 * (true = incluso, false = não incluso, string = quantidade/detalhe).
 */
export type ComparisonValue = boolean | string;

export const kitComparison: { label: string; values: Record<string, ComparisonValue> }[] = [
  {
    label: "Clean Pro 100 ml",
    values: { "kit-cuidado-premium": "2 frascos", "kit-cuidado-completo": "1 frasco", "kit-cuidado-basico": "1 frasco" },
  },
  {
    label: "Enxaguante 100 ml",
    values: { "kit-cuidado-premium": "2 frascos", "kit-cuidado-completo": "1 frasco", "kit-cuidado-basico": "1 frasco" },
  },
  {
    label: "Pincel antiestático longo",
    values: { "kit-cuidado-premium": true, "kit-cuidado-completo": true, "kit-cuidado-basico": false },
  },
  {
    label: "Escova Stylus (agulha)",
    values: { "kit-cuidado-premium": true, "kit-cuidado-completo": false, "kit-cuidado-basico": false },
  },
  {
    label: "Flanelas de microfibra",
    values: { "kit-cuidado-premium": "7 unidades", "kit-cuidado-completo": "3 unidades", "kit-cuidado-basico": false },
  },
  {
    label: "Brinde chaveiro retrô",
    values: { "kit-cuidado-premium": true, "kit-cuidado-completo": true, "kit-cuidado-basico": false },
  },
  {
    label: "Embalagem",
    values: {
      "kit-cuidado-premium": "Caixa rígida magnética",
      "kit-cuidado-completo": "Cartão triplex",
      "kit-cuidado-basico": "Cartão triplex",
    },
  },
  {
    label: "Frete grátis",
    values: { "kit-cuidado-premium": true, "kit-cuidado-completo": true, "kit-cuidado-basico": "A partir de 2 un." },
  },
];
