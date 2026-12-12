/**
 * Faixa fina de benefícios acima do menu — vem das artes da campanha
 * (frete grátis, Pix, cartões, pronta-entrega, brinde). No celular rola
 * horizontalmente em loop; no desktop os itens ficam centralizados.
 */
const items = [
  "Frete grátis para todo o Brasil",
  "5% de desconto no Pix",
  "Até 6x no cartão",
  "Aceitamos todos os cartões",
  "Pronta-entrega no Brasil",
  "Comprou, ganhou! Chaveiro retrô exclusivo",
];

export function AnnouncementBar() {
  return (
    <div className="relative z-50 overflow-hidden bg-gold text-ink">
      <p className="sr-only">{items.join(" · ")}</p>
      <div
        aria-hidden="true"
        className="flex w-max animate-marquee gap-8 py-2 text-xs font-medium lg:w-full lg:justify-center"
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className={`flex items-center gap-8 whitespace-nowrap ${i >= items.length ? "lg:hidden" : ""}`}
          >
            {item}
            <span className="text-ink/40">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
