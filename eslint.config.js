import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import globals from "globals";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.node },
    rules: {
      "no-unused-vars": "warn",
      "eqeqeq": "error",
      "prefer-const": "warn",
      "no-var": "error",
      "semi": ["error", "always"],
      "no-labels": ["error", { allowLoop: true }],
      "no-constant-condition": ["error", { checkLoops: false }],
    },
  },
]);
