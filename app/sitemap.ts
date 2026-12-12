import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { products } from "@/lib/content/products";
import { siteConfig } from "@/lib/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/produtos",
    "/como-funciona",
    "/para-quem",
    "/para-quem/revenda",
    "/sobre",
    "/faq",
    "/contato",
    "/carrinho",
    "/politicas/trocas-e-devolucoes",
    "/politicas/privacidade",
    "/politicas/termos",
    "/politicas/entrega",
  ].map((path) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.6,
  }));

  const productRoutes = products.map((product) => ({
    url: `${siteConfig.url}/produtos/${product.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...productRoutes];
}
