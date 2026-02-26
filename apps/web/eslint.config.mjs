import { baseConfig, reactConfig, ignoresConfig } from '@fcc/config/eslint-config';

/** @type {import('eslint').Linter.Config[]} */
export default [
  ...ignoresConfig,
  ...baseConfig,
  ...reactConfig,
  {
    // Next.js generated files uitsluiten
    ignores: ['next-env.d.ts'],
  },
  {
    // Next.js pages/layouts mogen default exports hebben
    files: ['app/**/page.tsx', 'app/**/layout.tsx', 'app/**/loading.tsx', 'app/**/error.tsx', 'app/**/not-found.tsx'],
    rules: {
      'import-x/no-default-export': 'off',
    },
  },
];
