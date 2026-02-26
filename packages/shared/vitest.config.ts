import { defineConfig, mergeConfig } from 'vitest/config';
import baseConfig from '@fcc/config/vitest-config';

export default mergeConfig(baseConfig, defineConfig({}));
