/**
 * Header Component
 * Navigation and branding for the application
 * Features: responsive design, logo, church branding
 */

'use client';

import React from 'react';
import { Play } from 'lucide-react';

interface HeaderProps {
  appName?: string;
  organizationName?: string;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  appName = 'Sermon Videos',
  organizationName = 'Your Church',
  onRefresh,
  isRefreshing = false,
}) => {
  return (
    <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
      <div className="container-custom py-4 md:py-6">
        <div className="flex items-center justify-between gap-4">
          {/* Logo and branding */}
          <div className="flex items-center gap-3">
            {/* Icon */}
            <div className="p-2 bg-gradient-to-br from-primary-600 to-primary-700 rounded-lg shadow-md">
              <Play className="w-6 h-6 text-white fill-white" />
            </div>

            {/* Text branding */}
            <div className="space-y-0.5">
              <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
                {appName}
              </h1>
              <p className="text-xs md:text-sm text-slate-600">
                {organizationName}
              </p>
            </div>
          </div>

          {/* Navigation and actions */}
          <nav className="flex items-center gap-2 md:gap-4">
            {/* Refresh button */}
            {onRefresh && (
              <button
                onClick={onRefresh}
                disabled={isRefreshing}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors focus-visible"
                aria-label="Refresh videos"
                title="Refresh video list"
              >
                <svg
                  className={`w-5 h-5 text-slate-700 ${
                    isRefreshing ? 'animate-spin' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
              </button>
            )}

            {/* Links */}
            <a
              href="#about"
              className="hidden sm:inline-block text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors"
            >
              About
            </a>

            {/* GitHub link (optional) */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-block p-2 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="GitHub repository"
            >
              <svg
                className="w-5 h-5 text-slate-700"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.49.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.603-3.369-1.343-3.369-1.343-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.544 2.914 1.186.092-.923.35-1.544.636-1.9-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0110 4.817a9.6 9.6 0 012.5.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C17.137 18.194 20 14.44 20 10.017 20 4.484 15.522 0 10 0z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
