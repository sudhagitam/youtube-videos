/**
 * LoadingSkeleton Component
 * Displays animated skeleton loaders while content is loading
 * Improves perceived performance and user experience
 */

'use client';

import React from 'react';

interface LoadingSkeletonProps {
  count?: number;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-responsive w-full">
      {Array.from({ length: count }).map((_, index) => (
        <div key={`skeleton-${index}`} className="space-y-4 animate-fade-in">
          {/* Thumbnail skeleton */}
          <div className="relative w-full bg-slate-200 rounded-xl overflow-hidden aspect-video">
            <div className="absolute inset-0 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 animate-shimmer" />
          </div>

          {/* Content skeleton */}
          <div className="space-y-3">
            {/* Title skeleton - 2 lines */}
            <div className="space-y-2">
              <div className="h-4 bg-slate-200 rounded-lg w-full animate-pulse" />
              <div className="h-4 bg-slate-200 rounded-lg w-5/6 animate-pulse" />
            </div>

            {/* Channel name skeleton */}
            <div className="h-3 bg-slate-200 rounded-lg w-2/5 animate-pulse" />

            {/* Date skeleton */}
            <div className="pt-2 flex items-center justify-between">
              <div className="h-3 bg-slate-200 rounded-lg w-1/3 animate-pulse" />
              <div className="h-6 bg-primary-100 rounded-full w-16 animate-pulse" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

/**
 * Enhanced skeleton with staggered animation
 * Each skeleton loads with a slight delay for visual effect
 */
export const LoadingSkeletonStaggered: React.FC<LoadingSkeletonProps> = ({
  count = 6,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-responsive w-full">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={`skeleton-staggered-${index}`}
          className="space-y-4"
          style={{
            animation: `fadeIn 0.6s ease-in-out ${index * 0.1}s both`,
          }}
        >
          {/* Thumbnail skeleton */}
          <div className="relative w-full bg-slate-200 rounded-xl overflow-hidden aspect-video">
            <div className="absolute inset-0 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 animate-shimmer" />
          </div>

          {/* Content skeleton */}
          <div className="space-y-3">
            <div className="space-y-2">
              <div className="h-4 bg-slate-200 rounded-lg w-full animate-pulse" />
              <div className="h-4 bg-slate-200 rounded-lg w-5/6 animate-pulse" />
            </div>
            <div className="h-3 bg-slate-200 rounded-lg w-2/5 animate-pulse" />
            <div className="pt-2 flex items-center justify-between">
              <div className="h-3 bg-slate-200 rounded-lg w-1/3 animate-pulse" />
              <div className="h-6 bg-primary-100 rounded-full w-16 animate-pulse" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

/**
 * Hero skeleton for featured video section
 */
export const HeroSkeleton: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Featured video thumbnail */}
      <div className="relative w-full bg-slate-200 rounded-2xl overflow-hidden aspect-video max-h-[500px]">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 animate-shimmer" />
      </div>

      {/* Featured video info */}
      <div className="space-y-3">
        <div className="space-y-2">
          <div className="h-6 bg-slate-200 rounded-lg w-3/4 animate-pulse" />
          <div className="h-4 bg-slate-200 rounded-lg w-full animate-pulse" />
        </div>
        <div className="pt-4 flex items-center gap-4">
          <div className="h-4 bg-slate-200 rounded-lg w-1/4 animate-pulse" />
          <div className="h-8 bg-primary-100 rounded-lg w-32 animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default LoadingSkeleton;
