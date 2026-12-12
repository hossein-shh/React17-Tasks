import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import prettier from "eslint-config-prettier";

export default [
  // پوشه‌هایی که بررسی نمی‌شوند
  { ignores: ["dist", "node_modules"] },

  // قوانین آماده جاوااسکریپت، React و Hooks
  js.configs.recommended,
  react.configs.flat.recommended,
  react.configs.flat["jsx-runtime"],
  reactHooks.configs["recommended-latest"],

  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    settings: {
      react: { version: "detect" },
    },
    // استفاده از props بدون PropTypes مجاز است
    rules: {
      "react/prop-types": "off",
    },
  },

  // خاموش کردن قوانین تداخل‌دار با Prettier (باید آخر باشد)
  prettier,
];
