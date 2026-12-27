import type { NextConfig } from "next";

/** No `npm run dev` e no STG dá para pular carros. Em produção, nunca. */
const comFerramentasDeTeste =
  process.env.NODE_ENV === "development" || process.env.AMBIENTE === "stg";

const nextConfig: NextConfig = {
  env: {
    // Vazio em produção: o build apaga o código das ferramentas.
    FERRAMENTAS_DE_TESTE: comFerramentasDeTeste ? "sim" : "",
  },
  output: "export",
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
