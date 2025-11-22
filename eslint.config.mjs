import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Custom rules for project-specific patterns
  {
    rules: {
      // Allow synchronous setState in effects for DOM measurement patterns
      // React 18+ automatic batching prevents cascading renders
      // This is necessary for scroll/resize measurements that require immediate DOM reads
      'react-hooks/set-state-in-effect': 'off',
      // Allow variables prefixed with underscore to be unused
      // This is a common pattern for intentionally unused variables
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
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
