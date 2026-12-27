import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["app/**", "components/**", "hooks/**", "lib/**", "regras/**"],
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
      ],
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
