/**
 * ErrorDisplay Component
 * Displays error messages with helpful guidance
 */

'use client';

import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorDisplayProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  isRetrying?: boolean;
  error?: Error | string;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({
  title = 'Something went wrong',
  message = 'Failed to load videos. Please check your channel ID and try again.',
  onRetry,
  isRetrying = false,
  error,
}) => {
  return (
    <div className="rounded-lg bg-red-50 border border-red-200 p-6 md:p-8 my-8">
      {/* Error icon and title */}
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <AlertCircle className="w-6 h-6 text-red-600 mt-0.5" />
        </div>

        <div className="flex-1 space-y-3">
          {/* Title */}
          <h3 className="text-lg font-semibold text-red-900">{title}</h3>

          {/* Message */}
          <p className="text-red-800 leading-relaxed">{message}</p>

          {/* Error details if available */}
          {error && (
            <details className="mt-4">
              <summary className="cursor-pointer text-sm font-medium text-red-700 hover:text-red-900">
                Error Details
              </summary>
              <pre className="mt-2 bg-red-100 rounded p-3 text-xs text-red-900 overflow-auto max-h-48 font-mono">
                {typeof error === 'string'
                  ? error
                  : error instanceof Error
                    ? error.message
                    : JSON.stringify(error, null, 2)}
              </pre>
            </details>
          )}

          {/* Troubleshooting steps */}
          <div className="mt-4 space-y-2 text-sm text-red-800">
            <p className="font-semibold">Troubleshooting steps:</p>
            <ul className="list-disc list-inside space-y-1 ml-1">
              <li>Verify your YouTube channel ID is correct</li>
              <li>Ensure the channel has at least one public video</li>
              <li>Check that the channel's RSS feed is enabled</li>
              <li>Wait a moment and try again</li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 pt-4">
            {onRetry && (
              <button
                onClick={onRetry}
                disabled={isRetrying}
                className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                {isRetrying && <RefreshCw className="w-4 h-4 animate-spin" />}
                {isRetrying ? 'Retrying...' : 'Try Again'}
              </button>
            )}

            <a
              href="https://www.youtube.com/account_advanced"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-200 text-slate-900 rounded-lg hover:bg-slate-300 transition-colors font-medium"
            >
              Find Channel ID
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * EmptyState Component
 * Displays when no videos are found
 */
export const EmptyState: React.FC<{ isSearching?: boolean }> = ({
  isSearching = false,
}) => {
  return (
    <div className="rounded-lg bg-slate-50 border border-slate-200 p-12 md:p-16 text-center">
      {/* Illustration (using text) */}
      <div className="text-6xl mb-4">🎬</div>

      {/* Title */}
      <h3 className="text-2xl font-bold text-slate-900 mb-2">
        {isSearching ? 'No videos found' : 'No videos yet'}
      </h3>

      {/* Description */}
      <p className="text-slate-600 mb-6 max-w-sm mx-auto">
        {isSearching
          ? 'Try adjusting your search terms or filters to find what you are looking for.'
          : 'This channel does not have any public videos yet. Check back soon!'}
      </p>

      {/* Suggestions */}
      {!isSearching && (
        <div className="space-y-2 text-sm text-slate-600">
          <p className="font-semibold">In the meantime, you can:</p>
          <ul className="space-y-1 text-slate-600">
            <li>Check the YouTube channel directly</li>
            <li>Subscribe for notifications when new content is published</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default ErrorDisplay;
