import type { Config } from 'tailwindcss';
import { colors, fontFamily } from '@fcc/config/tailwind-theme';

const config: Config = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    '../../packages/ui/src/**/*.{js,jsx,ts,tsx}',
    '../../packages/ui/index.ts',
    '../../packages/shared/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors,
      fontFamily,
    },
  },
  plugins: [],
};

export default config;
