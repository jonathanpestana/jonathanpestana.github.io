import js from "@eslint/js";
import ts from "typescript-eslint";
export default ts.config(
  {
    ignores: ["dist/**", ".ssr/**", "playwright-report/**", "test-results/**"],
  },
  js.configs.recommended,
  ...ts.configs.recommended,
);
