import { baseConfig, reactConfig, ignoresConfig } from '@fcc/config/eslint-config';

/** @type {import('eslint').Linter.Config[]} */
export default [...ignoresConfig, ...baseConfig, ...reactConfig];
