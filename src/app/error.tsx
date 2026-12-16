'use client';

import React from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-background-100 text-primary-900 mx-auto">
        <AlertTriangle className="w-6 h-6" aria-hidden="true" />
      </div>
      <h1 className="text-2xl sm:text-3xl font-bold text-text-900">
        Unable to Render Publication View
      </h1>
      <p className="text-base text-text-700 max-w-md mx-auto leading-relaxed">
        {error.message || 'An unexpected interruption occurred while loading this scholarly record.'}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={reset}
          className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Try Again</span>
        </button>
        <Link
          href="/"
          className="btn-base border border-background-300 bg-primary-50 hover:bg-secondary-100 text-text-950"
        >
          Return to Khursheed Wani Journal Home
        </Link>
      </div>
    </div>
  );
}
