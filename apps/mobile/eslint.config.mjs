import { baseConfig, reactConfig, ignoresConfig } from '@fcc/config/eslint-config';

/** @type {import('eslint').Linter.Config[]} */
export default [
  ...ignoresConfig,
  ...baseConfig,
  ...reactConfig,
  {
    // Expo Router screens mogen default exports hebben
    files: ['app/**/*.tsx'],
    rules: {
      'import-x/no-default-export': 'off',
    },
  },
];
