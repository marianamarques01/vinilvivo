/**
 * Loader do next/image para a exportação estática (GitHub Pages): não há
 * otimização no servidor, então a imagem é servida como está. Só prefixamos o
 * basePath nos caminhos locais. O `w` na query é ignorado pelo Pages, mas
 * evita o aviso do Next de loader que não usa a largura.
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("/")) return src;
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}${src}?w=${width}`;
}
