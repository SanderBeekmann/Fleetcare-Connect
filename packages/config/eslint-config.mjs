import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import eslintConfigPrettier from 'eslint-config-prettier';
import pluginImportX from 'eslint-plugin-import-x';
import pluginReact from 'eslint-plugin-react';
import pluginReactHooks from 'eslint-plugin-react-hooks';

/** @type {import('eslint').Linter.Config[]} */
export const baseConfig = [
  js.configs.recommended,
  ...tseslint.configs.strict,
  eslintConfigPrettier,
  {
    plugins: {
      'import-x': pluginImportX,
    },
    rules: {
      // TypeScript strict — geen any
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],

      // Geen console.log in productie — gebruik Sentry
      'no-console': ['error', { allow: ['warn', 'error'] }],

      // ES Modules — import ordering
      'import-x/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
      'import-x/no-duplicates': 'error',

      // Prefer named exports (behalve Next.js pages)
      'import-x/no-default-export': 'off',
    },
  },
];

/** @type {import('eslint').Linter.Config[]} */
export const reactConfig = [
  {
    plugins: {
      react: pluginReact,
      'react-hooks': pluginReactHooks,
    },
    rules: {
      ...pluginReactHooks.configs.recommended.rules,
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'react/jsx-no-target-blank': 'error',
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
  },
];

/** @type {import('eslint').Linter.Config[]} */
export const ignoresConfig = [
  {
    ignores: [
      'node_modules/',
      'dist/',
      '.next/',
      '.expo/',
      'coverage/',
      '*.config.js',
      '*.config.mjs',
      '*.config.ts',
      'babel.config.js',
      'metro.config.js',
    ],
  },
];
