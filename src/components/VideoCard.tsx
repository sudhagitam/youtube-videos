/**
 * VideoCard Component
 * Displays individual video with thumbnail, title, and metadata
 * Features: hover effects, autoplay preview, play button, responsive design
 */

'use client';

import React from 'react';
import Image from 'next/image';
import { Play, Volume2, VolumeX } from 'lucide-react';
import { Video } from '@/types';

interface VideoCardProps {
  video: Video;
  onPlay: (video: Video) => void;
  isLatest?: boolean;
}

export const VideoCard: React.FC<VideoCardProps> = ({
  video,
  onPlay,
  isLatest = false,
}) => {
  const [imageLoaded, setImageLoaded] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);
  const [showPreview, setShowPreview] = React.useState(false);
  const [isMuted, setIsMuted] = React.useState(true);
  const iframeRef = React.useRef<HTMLIFrameElement>(null);

  // Handle hover enter with delay for preview
  const handleMouseEnter = () => {
    setIsHovered(true);
    // Show preview after 800ms hover
    const timer = setTimeout(() => {
      setShowPreview(true);
    }, 800);
    return () => clearTimeout(timer);
  };

  // Handle hover leave
  const handleMouseLeave = () => {
    setIsHovered(false);
    setShowPreview(false);
    setIsMuted(true);
  };

  return (
    <button
      onClick={() => onPlay(video)}
      className="group relative w-full text-left transition-all duration-300 transform hover:scale-105"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label={`Play: ${video.title}`}
    >
      {/* Latest badge */}
      {isLatest && (
        <div className="absolute top-3 left-3 z-30 bg-gradient-to-r from-primary-600 to-primary-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg animate-pulse pointer-events-none">
          LATEST
        </div>
      )}

      {/* Thumbnail container with aspect ratio 16:9 */}
      <div className="relative w-full overflow-hidden rounded-xl bg-slate-200">
        {/* Skeleton loading state */}
        {!imageLoaded && !showPreview && (
          <div className="absolute inset-0 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 animate-shimmer" />
        )}

        {/* Main thumbnail image or video preview */}
        <div className="relative aspect-video w-full overflow-hidden">
          {/* Static thumbnail (hidden when preview is shown) */}
          {!showPreview && (
            <Image
              src={video.thumbnail}
              alt={video.title}
              fill
              className={`object-cover transition-all duration-300 ${
                isHovered ? 'scale-110' : 'scale-100'
              } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoadingComplete={() => setImageLoaded(true)}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              priority={isLatest}
            />
          )}

          {/* Autoplay preview iframe (shows on hover) */}
          {showPreview && (
            <div className="absolute inset-0 bg-black">
              <iframe
                ref={iframeRef}
                className="w-full h-full absolute inset-0"
                src={`https://www.youtube.com/embed/${video.id}?autoplay=1&controls=0&modestbranding=1&rel=0&fs=0&iv_load_policy=3${
                  isMuted ? '&mute=1' : ''
                }`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                style={{
                  border: 'none',
                  backgroundColor: '#000',
                }}
              />

              {/* Sound toggle button for preview */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMuted(!isMuted);
                }}
                className="absolute bottom-2 right-2 z-20 bg-black/70 hover:bg-black/90 text-white rounded-full p-2 transition-all duration-200"
                aria-label={isMuted ? 'Unmute preview' : 'Mute preview'}
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
            </div>
          )}
        </div>

        {/* Dark overlay on hover (when not showing preview) */}
        {!showPreview && (
          <div
            className={`absolute inset-0 bg-black/30 transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Play button - appears on hover (hidden during preview) */}
        {!showPreview && (
          <div
            className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="bg-white/95 backdrop-blur-sm rounded-full p-4 shadow-xl transform transition-transform duration-300 group-hover:scale-110">
              <Play className="w-6 h-6 text-primary-600 fill-primary-600" />
            </div>
          </div>
        )}

        {/* Duration badge */}
        {!showPreview && (
          <div className="absolute bottom-3 right-3 bg-black/80 text-white px-2 py-1 rounded text-xs font-semibold z-10">
            Series
          </div>
        )}

        {/* Hover hint text for preview */}
        {isHovered && !showPreview && (
          <div className="absolute bottom-3 left-3 z-10 bg-black/80 text-white px-2 py-1 rounded text-xs font-medium animate-fade-in">
            Hover to preview
          </div>
        )}
      </div>

      {/* Title and metadata section */}
      <div className="mt-4 space-y-2">
        {/* Title - truncated to 2 lines */}
        <h3
          className="text-sm sm:text-base font-semibold text-slate-900 line-clamp-2 group-hover:text-primary-600 transition-colors duration-200"
          title={video.title}
        >
          {video.title}
        </h3>

        {/* Channel name */}
        <p className="text-xs sm:text-sm text-slate-600">
          {video.channelName}
        </p>

        {/* Published date */}
        <div className="flex items-center justify-between pt-2">
          <time className="text-xs text-slate-500">
            {video.publishedAtFormatted}
          </time>

          {/* Optional: View count or engagement indicator */}
          <span className="inline-block bg-primary-50 text-primary-700 px-2.5 py-1 rounded-full text-xs font-medium">
            Sermon
          </span>
        </div>
      </div>

      {/* Additional description preview (optional) */}
      {video.description && (
        <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="text-xs text-slate-500 line-clamp-2">
            {video.description.replace(/<[^>]*>/g, '')}
          </p>
        </div>
      )}
    </button>
  );
};

export default VideoCard;
