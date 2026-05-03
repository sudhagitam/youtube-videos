/**
 * FeaturedVideoHero Component
 * Displays the latest sermon/video in a prominent hero section
 * Features: large thumbnail, call-to-action button, metadata
 */

'use client';

import React from 'react';
import Image from 'next/image';
import { Play, ChevronRight } from 'lucide-react';
import { Video } from '@/types';

interface FeaturedVideoHeroProps {
  video: Video;
  onPlay: (video: Video) => void;
  isLoading?: boolean;
}

export const FeaturedVideoHero: React.FC<FeaturedVideoHeroProps> = ({
  video,
  onPlay,
  isLoading = false,
}) => {
  const [imageLoaded, setImageLoaded] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);

  if (isLoading) {
    return null; // Loading skeleton is handled by parent
  }

  return (
    <section className="mb-12 md:mb-16 overflow-hidden">
      {/* Hero container */}
      <div
        className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 shadow-lg-elegant"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Background image with overlay */}
        <div className="relative h-96 md:h-[500px] w-full overflow-hidden">
          {/* Image */}
          <Image
            src={video.thumbnail}
            alt={video.title}
            fill
            className={`object-cover transition-transform duration-500 ${
              isHovered ? 'scale-110' : 'scale-100'
            } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoadingComplete={() => setImageLoaded(true)}
            priority
            sizes="100vw"
          />

          {/* Dark overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* LATEST badge */}
          <div className="absolute top-6 left-6 z-10 flex items-center gap-2 bg-gradient-to-r from-primary-600 to-primary-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
            <span className="animate-pulse">●</span>
            LATEST SERMON
          </div>

          {/* Play button overlay */}
          <button
            onClick={() => onPlay(video)}
            className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            aria-label={`Play: ${video.title}`}
          >
            <div className="bg-white/95 backdrop-blur-sm rounded-full p-6 shadow-2xl transform transition-transform duration-300 hover:scale-110">
              <Play className="w-8 h-8 text-primary-600 fill-primary-600" />
            </div>
          </button>
        </div>

        {/* Content section */}
        <div className="relative p-6 md:p-8 space-y-4 text-white">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <span>Sermons</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-accent-400 font-semibold">Latest</span>
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-5xl font-bold leading-tight line-clamp-3">
            {video.title}
          </h2>

          {/* Description */}
          {video.description && (
            <p className="text-base md:text-lg text-slate-200 line-clamp-2 max-w-2xl">
              {video.description.replace(/<[^>]*>/g, '').substring(0, 200)}...
            </p>
          )}

          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-6 pt-2 text-sm md:text-base">
            <div className="flex items-center gap-2">
              <time className="text-slate-300">{video.publishedAtFormatted}</time>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full backdrop-blur-sm">
              <span className="text-slate-200">{video.channelName}</span>
            </div>
          </div>

          {/* Call-to-action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={() => onPlay(video)}
              className="btn-primary flex items-center justify-center gap-2 group"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Watch Now</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-center flex items-center justify-center gap-2"
            >
              <span>Watch on YouTube</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Accent bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-600 via-accent-500 to-primary-600" />
      </div>
    </section>
  );
};

export default FeaturedVideoHero;
