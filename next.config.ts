import type { NextConfig } from "next";

// Sitio 100 % estático (D64 de EGORA): sin servidor ni backend. `next build` genera la carpeta `out/`.
// Según node_modules/next/dist/docs/app/guides/static-exports.md, cacheComponents y partialPrefetching
// no son compatibles todavía con `output: "export"`, por eso no se activan.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
