/**
 * Footer Component
 * Application footer with links and information
 */

'use client';

import React from 'react';

interface FooterProps {
  organizationName?: string;
  year?: number;
}

export const Footer: React.FC<FooterProps> = ({
  organizationName = 'Your Church',
  year = new Date().getFullYear(),
}) => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 mt-16 md:mt-24">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About section */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900">About</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Access sermons and messages from {organizationName}. Built with
              modern web technology for an exceptional viewing experience.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#home"
                  className="text-slate-600 hover:text-primary-600 transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#videos"
                  className="text-slate-600 hover:text-primary-600 transition-colors"
                >
                  All Sermons
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-slate-600 hover:text-primary-600 transition-colors"
                >
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Connect section */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900">Connect</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-primary-600 transition-colors flex items-center gap-2"
                >
                  YouTube Channel
                  <svg
                    className="w-3 h-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M11 3a1 1 0 100 2h3.586L9.293 9.293a1 1 0 001.414 1.414L16 6.414V10a1 1 0 100 2h-7a1 1 0 01-1-1V3z" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@example.com"
                  className="text-slate-600 hover:text-primary-600 transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-200 pt-8">
          {/* Copyright and tech info */}
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-slate-600 gap-4">
            <p>
              &copy; {year} {organizationName}. All rights reserved.
            </p>

            <div className="flex items-center gap-4 text-xs">
              <span className="text-slate-500">Built with</span>
              <a
                href="https://nextjs.org"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-600 transition-colors"
                title="Next.js"
              >
                Next.js
              </a>
              <span className="text-slate-300">•</span>
              <a
                href="https://tailwindcss.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-600 transition-colors"
                title="Tailwind CSS"
              >
                Tailwind CSS
              </a>
              <span className="text-slate-300">•</span>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-600 transition-colors"
                title="YouTube"
              >
                YouTube
              </a>
            </div>
          </div>

          {/* Privacy and terms */}
          <div className="flex items-center justify-center gap-6 mt-6 text-xs text-slate-500">
            <a href="#privacy" className="hover:text-primary-600 transition-colors">
              Privacy Policy
            </a>
            <span className="text-slate-300">•</span>
            <a href="#terms" className="hover:text-primary-600 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
