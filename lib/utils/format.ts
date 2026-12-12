export function formatBRL(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

/** Desconto à vista no Pix (5%), conforme as artes da campanha. */
export const PIX_DISCOUNT = 0.05;

export function pixPrice(value: number): number {
  return Math.round(value * (1 - PIX_DISCOUNT) * 100) / 100;
}
