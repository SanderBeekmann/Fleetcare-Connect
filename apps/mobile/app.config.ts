import type { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'FleetCare Connect',
  slug: 'fleetcare-connect',
  version: '0.0.1',
  orientation: 'portrait',
  scheme: 'fleetcare',
  userInterfaceStyle: 'automatic',
  newArchEnabled: true,
  experiments: {
    tsconfigPaths: true,
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.fleetcare.connect',
  },
  android: {
    package: 'com.fleetcare.connect',
    adaptiveIcon: {
      backgroundColor: '#074789',
    },
  },
  web: {
    bundler: 'metro',
  },
  plugins: ['expo-router'],
});
