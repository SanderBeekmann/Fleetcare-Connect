const SENTRY_DSN = process.env.NEXT_PUBLIC_SENTRY_DSN ?? process.env.EXPO_PUBLIC_SENTRY_DSN ?? '';
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

export type SentryConfig = {
  dsn: string;
  environment: string;
  tracesSampleRate: number;
  replaysSessionSampleRate: number;
  replaysOnErrorSampleRate: number;
};

export function getSentryConfig(): SentryConfig {
  return {
    dsn: SENTRY_DSN,
    environment: IS_PRODUCTION ? 'production' : 'development',
    tracesSampleRate: IS_PRODUCTION ? 0.1 : 1.0,
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,
  };
}

export function captureError(error: unknown, context?: Record<string, unknown>): void {
  if (!IS_PRODUCTION) {
    console.error('[Sentry]', error, context);
  }
  // Actual Sentry.captureException will be called by platform-specific init
}
