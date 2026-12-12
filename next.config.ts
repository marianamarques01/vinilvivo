import type { NextConfig } from "next";

/**
 * Exportação estática para o GitHub Pages.
 * - NEXT_PUBLIC_BASE_PATH: "/vinilvivo" no deploy (site em usuario.github.io/vinilvivo);
 *   vazio em desenvolvimento e quando houver domínio próprio.
 * - Imagens: sem servidor de otimização no Pages, então um loader próprio só
 *   acrescenta o basePath (lib/image-loader.ts).
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
};

export default nextConfig;
