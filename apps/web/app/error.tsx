'use client';

import * as Sentry from '@sentry/nextjs';
import { useEffect } from 'react';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h2 className="text-2xl font-bold text-danger">Er is iets misgegaan</h2>
      <p className="text-neutral-500">{error.message}</p>
      <button
        onClick={reset}
        className="rounded-lg bg-primary px-6 py-2 text-white hover:bg-primary-light"
      >
        Probeer opnieuw
      </button>
    </div>
  );
}
