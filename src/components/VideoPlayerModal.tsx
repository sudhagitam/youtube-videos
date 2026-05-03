/**
 * VideoPlayerModal Component
 * Displays a modal with embedded YouTube player
 * Features: responsive iframe, keyboard controls, close button
 */

'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { Video } from '@/types';

interface VideoPlayerModalProps {
  video: Video | null;
  isOpen: boolean;
  onClose: () => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  video,
  isOpen,
  onClose,
}) => {
  // Handle Escape key to close modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !video) {
    return null;
  }

  // Extract video ID from YouTube URL
  const videoId = video.id || video.url.match(/v=([^&]+)/)?.[1];

  if (!videoId) {
    return (
      <div
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label="Video player"
      >
        <div
          className="bg-white rounded-2xl max-w-4xl w-full p-6 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-slate-900 pr-8 line-clamp-1">
              {video.title}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="Close modal"
            >
              <X className="w-6 h-6 text-slate-600" />
            </button>
          </div>
          <div className="bg-slate-100 rounded-lg p-8 text-center">
            <p className="text-slate-600">Video ID not available</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition-opacity duration-300 cursor-pointer"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="player-title"
      >
        <div
          className="bg-white rounded-2xl max-w-5xl w-full shadow-2xl transform transition-all duration-300 animate-fade-in-up"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header with close button */}
          <div className="flex items-start justify-between p-4 md:p-6 border-b border-slate-200">
            <div className="flex-1 pr-4">
              <h2
                id="player-title"
                className="text-lg md:text-2xl font-bold text-slate-900 line-clamp-2"
              >
                {video.title}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                {video.publishedAtFormatted}
              </p>
            </div>
            <button
              onClick={onClose}
              className="flex-shrink-0 p-2 hover:bg-slate-100 rounded-lg transition-colors focus-visible"
              aria-label="Close video player"
            >
              <X className="w-6 h-6 text-slate-600 hover:text-slate-900" />
            </button>
          </div>

          {/* Video player container */}
          <div className="relative w-full bg-black overflow-hidden">
            {/* Aspect ratio container for responsive iframe */}
            <div className="relative aspect-video">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&fs=1&iv_load_policy=3&modestbranding=1&rel=0&cc_load_policy=1`}
                title={video.title}
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                style={{
                  backgroundColor: '#000',
                  border: 'none',
                }}
              />
            </div>
          </div>

          {/* Description section */}
          <div className="p-4 md:p-6 bg-slate-50 border-t border-slate-200">
            <div className="space-y-3">
              {/* Metadata */}
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-slate-600">Published:</span>
                  <time className="font-semibold text-slate-900">
                    {video.publishedAtFormatted}
                  </time>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-600">Channel:</span>
                  <span className="font-semibold text-slate-900">
                    {video.channelName}
                  </span>
                </div>
              </div>

              {/* Description */}
              {video.description && (
                <div className="pt-4">
                  <h3 className="font-semibold text-slate-900 mb-2">Description</h3>
                  <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap line-clamp-4">
                    {video.description.replace(/<[^>]*>/g, '').substring(0, 300)}...
                  </p>
                </div>
              )}

              {/* Video URL */}
              <div className="pt-2 flex items-center gap-2">
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 font-semibold text-sm inline-flex items-center gap-1"
                >
                  Watch on YouTube →
                </a>
              </div>
            </div>
          </div>

          {/* Keyboard hint */}
          <div className="px-4 md:px-6 py-3 bg-slate-100 text-xs text-slate-600 rounded-b-2xl">
            💡 Tip: Press <kbd className="bg-white px-2 py-1 rounded ml-1">Esc</kbd> to close
          </div>
        </div>
      </div>
    </>
  );
};

export default VideoPlayerModal;
