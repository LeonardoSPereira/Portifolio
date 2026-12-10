import next from "eslint-config-next";
import tsParser from "@typescript-eslint/parser";
import tseslint from "@typescript-eslint/eslint-plugin";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import prettier from "eslint-plugin-prettier";

const config = [
  {
    ignores: [
      "node_modules/",
      ".next/",
      ".next-playwright/",
      "coverage/",
      "dist/",
      "playwright-report/",
      "test-results/",
    ],
  },
  // Next.js flat config
  ...next,

  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    ignores: [
      "node_modules/",
      ".next/",
      ".next-playwright/",
      "coverage/",
      "dist/",
      "playwright-report/",
      "test-results/",
    ],

    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 2024,
        sourceType: "module",
        project: true,
      },
    },

    plugins: {
      "@typescript-eslint": tseslint,
      "simple-import-sort": simpleImportSort,
      prettier,
    },

    rules: {
      // --- import sort ---
      "simple-import-sort/imports": "error",

      // --- TypeScript rules ---
      camelcase: "off",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/no-non-null-asserted-nullish-coalescing": "off",
      "@typescript-eslint/no-non-null-asserted-optional-chain": "off",
      "react-hooks/incompatible-library": "off",
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/immutability": "off",
      "react-hooks/purity": "off",

      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", disallowTypeAnnotations: false },
      ],

      // --- Prettier integration ---
      "prettier/prettier": [
        "error",
        {
          printWidth: 80,
          tabWidth: 2,
          singleQuote: true,
          trailingComma: "all",
          arrowParens: "always",
          semi: false,
          endOfLine: "auto",
        },
      ],

      "jsx-a11y/alt-text": [
        "warn",
        {
          elements: ["img"],
          img: ["Image"],
        },
      ],
      "jsx-a11y/aria-props": "warn",
      "jsx-a11y/aria-proptypes": "warn",
      "jsx-a11y/aria-unsupported-elements": "warn",
      "jsx-a11y/role-has-required-aria-props": "warn",
      "jsx-a11y/role-supports-aria-props": "warn",
    },

    settings: {
      next: {
        rootDir: ["./"],
      },
      react: {
        version: "detect",
      },
    },
  },
];

export default config;