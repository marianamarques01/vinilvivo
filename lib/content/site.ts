export const siteConfig = {
  name: "Vinil Vivo",
  tagline: "Mais vida para sua coleção",
  // No deploy do GitHub Pages vem de NEXT_PUBLIC_SITE_URL (ver .github/workflows/deploy.yml).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vinilvivo.com.br",
  description:
    "Vinil Vivo Clean Pro: solução avançada para limpeza profunda de discos de vinil. Menos chiado, mais música — kits e acessórios com frete grátis para todo o Brasil.",
  legalName: "Vinil Vivo Comércio de Produtos de Limpeza Ltda.",
  cnpj: "69.563.156/0001-87",
  city: "Belo Horizonte (MG)",
  email: "vinilvivo.suporte@gmail.com",
  whatsapp: "(31) 98404-2939",
  whatsappLink: "https://wa.me/5531984042939",
  instagram: "https://instagram.com/vinilvivo__",
  instagramHandle: "@vinilvivo__",
} as const;

export type NavItem = {
  label: string;
  href: string;
  /** Abre em nova aba (ex: Instagram). */
  external?: boolean;
};

export const mainNav: NavItem[] = [
  { label: "Kits", href: "/#produtos" },
  { label: "Acessórios", href: "/#acessorios" },
  { label: "Como Funciona", href: "/como-funciona" },
  { label: "Para Quem É", href: "/#para-quem" },
  { label: "Sobre", href: "/sobre" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contato", href: "https://instagram.com/vinilvivo__", external: true },
];

export const policyNav: NavItem[] = [
  { label: "Trocas e Devoluções", href: "/politicas/trocas-e-devolucoes" },
  { label: "Política de Privacidade", href: "/politicas/privacidade" },
  { label: "Termos de Uso", href: "/politicas/termos" },
  { label: "Política de Entrega", href: "/politicas/entrega" },
];
