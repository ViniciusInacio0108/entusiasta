import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["app/**", "components/**", "hooks/**", "lib/**", "dominio/**", "externo/**"],
    ignores: ["lib/cores.ts"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "BinaryExpression[operator=/^[!=]==?$/][left.operator!='typeof'] > Literal[value=/./]",
          message: "Compare com um enum ou uma constante, não com texto solto.",
        },
        {
          selector:
            ":matches(Literal[value=/#[0-9a-f]{3,8}\\b/i], TemplateElement[value.raw=/#[0-9a-f]{3,8}\\b/i])",
          message:
            "Dê um nome à cor em lib/cores.ts ou no @theme de app/globals.css.",
        },
        {
          selector:
            ":matches(Literal[value=/\\blg:/], TemplateElement[value.raw=/\\blg:/])",
          message:
            "O que muda entre celular e computador fica em components/celular e components/computador.",
        },
      ],
    },
  },
  {
    // O domínio não conhece nada de fora dele.
    files: ["dominio/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: "^(?!\\.{1,2}/)|/(app|components|dados|externo|hooks|lib)/",
              message: "O domínio só importa arquivos do próprio domínio.",
            },
          ],
        },
      ],
      "no-restricted-globals": [
        "error",
        "window",
        "document",
        "navigator",
        "localStorage",
        "fetch",
      ],
    },
  },
  {
    // A interface recebe os serviços prontos, sem saber de onde vêm.
    files: ["components/**", "hooks/**", "lib/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: "(^|/)(externo|dados)(/|$)",
              message: "Use os serviços de dominio/portas.ts.",
            },
          ],
        },
      ],
      "no-restricted-globals": ["error", "localStorage", "fetch"],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
