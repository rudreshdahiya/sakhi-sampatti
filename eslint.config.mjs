import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Vendored Hallmark design skill and its output.
    ".claude/**",
    ".hallmark/**",
    // Vendored React Bits components, kept as published (they use the "latest ref" pattern).
    "app/components/bits/**",
  ]),
]);

export default eslintConfig;
