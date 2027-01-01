import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({ baseDirectory: __dirname });

const eslintConfig = [
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      // Generato da Next a ogni build
      "next-env.d.ts",
      // Musiche e grafiche di lavoro: non è codice del sito.
      "assets/**",
      // Il gioco per le mamme: pagina a sé, JavaScript semplice servito com'è.
      "public/arcade/**",
    ],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
];

export default eslintConfig;
