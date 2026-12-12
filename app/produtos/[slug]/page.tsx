import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryLabel, getProductBySlug, products } from "@/lib/content/products";
import { siteConfig } from "@/lib/content/site";
import { Container } from "@/components/ui/Container";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchaseBox } from "@/components/product/ProductPurchaseBox";
import { JsonLd } from "@/components/seo/JsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/produtos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return {
    title: product.shortName,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: product.images.map((img) => ({ url: img.src, alt: img.alt })),
    },
  };
}

export default async function ProductPage({ params }: PageProps<"/produtos/[slug]">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const productUrl = `${siteConfig.url}/produtos/${product.slug}`;

  return (
    <section className="bg-cream text-ink py-12 sm:py-20">
      <Container>
        <nav aria-label="Trilha" className="text-sm text-ink/60 mb-8">
          <Link href="/produtos" className="hover:underline">
            Produtos
          </Link>{" "}
          / <span className="text-ink">{product.shortName}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          <ProductGallery images={product.images} />

          <div>
            <p className="font-lab text-xs tracking-widest text-gold-deep uppercase mb-2">
              {categoryLabel(product)}
            </p>
            <h1 className="font-display font-semibold text-3xl sm:text-4xl mb-3">{product.name}</h1>
            <p className="font-display italic text-lg text-ink/70 mb-6">{product.tagline}</p>

            <div className="flex flex-wrap gap-2 mb-6">
              {product.idealFor.map((tag) => (
                <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full bg-ink text-cream">
                  {tag}
                </span>
              ))}
            </div>

            <ProductPurchaseBox
              slug={product.slug}
              ctaLabel={product.ctaLabel}
              price={product.price}
              compareAtPrice={product.compareAtPrice}
              guarantee={product.guarantee}
              shipping={product.shipping}
            />

            <div className="mt-10 space-y-4">
              {product.description.map((paragraph, i) => (
                <p key={i} className="text-ink/80 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {product.includes && (
              <div className="mt-8">
                <h2 className="font-display font-semibold text-lg mb-3">{product.category === "kit" ? "O que vem no kit" : "O que vem na embalagem"}</h2>
                <ul className="space-y-1.5 text-sm text-ink/80">
                  {product.includes.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-gold-deep">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Modo de uso — só para os kits de limpeza */}
        {product.howToUse.length > 0 && (
        <div className="mt-16 max-w-2xl">
          <h2 className="font-display font-semibold text-2xl mb-6">Como funciona — quatro etapas</h2>
          <ol className="space-y-4">
            {product.howToUse.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex-none w-8 h-8 rounded-full bg-gold text-ink font-semibold text-sm flex items-center justify-center">
                  {i + 1}
                </span>
                <p className="text-ink/80 pt-1">{step}</p>
              </li>
            ))}
          </ol>
          {product.howToUseNote && (
            <p className="mt-6 text-sm italic text-ink/60">{product.howToUseNote}</p>
          )}
        </div>
        )}
      </Container>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.shortDescription,
          image: product.images.map((img) => `${siteConfig.url}${img.src}`),
          brand: { "@type": "Brand", name: siteConfig.name },
          offers: {
            "@type": "Offer",
            url: productUrl,
            priceCurrency: "BRL",
            price: product.price.toFixed(2),
            availability: "https://schema.org/InStock",
            itemCondition: "https://schema.org/NewCondition",
          },
        }}
      />
    </section>
  );
}
