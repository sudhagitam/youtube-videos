/**
 * Home Page Component
 * Main page displaying featured video and video grid with search/filter
 * Features: infinite scroll, autoplay preview, SEO optimization
 */

'use client';

import React, { useState, useCallback, useEffect } from 'react';
import useSWR from 'swr';
import {
  Header,
  Footer,
  VideoCard,
  VideoPlayerModal,
  FeaturedVideoHero,
  SearchFilter,
  LoadingSkeletonStaggered,
  HeroSkeleton,
  ErrorDisplay,
  EmptyState,
} from '@/components';
import { Video, FeedResponse } from '@/types';
import { useInfiniteScroll } from '@/lib/useInfiniteScroll';

// Constants for pagination
const VIDEOS_PER_PAGE = 12;
const LOAD_MORE_OFFSET = 50; // pixels from bottom to trigger load

/**
 * Fetcher function for SWR
 * Handles API calls with error handling
 */
const fetcher = async (url: string): Promise<FeedResponse> => {
  const response = await fetch(url);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const error = new Error(
      errorData.message || `Failed to fetch: ${response.status}`
    );
    (error as any).status = response.status;
    throw error;
  }

  const data = await response.json();

  // Convert string dates to Date objects
  if (data.videos) {
    data.videos = data.videos.map((video: any) => ({
      ...video,
      publishedAt: new Date(video.publishedAt),
    }));
  }

  return data;
};

export default function HomePage() {
  // State management
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'title'>('newest');
  const [nocache, setNocache] = useState(false);
  const [displayedCount, setDisplayedCount] = useState(VIDEOS_PER_PAGE);

  // Get channel ID from environment
  const channelId = process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID;
  const appName = process.env.NEXT_PUBLIC_APP_NAME || 'Sermon Videos';
  const organizationName =
    process.env.NEXT_PUBLIC_ORGANIZATION_NAME || 'Your Church';

  // Data fetching with SWR
  const { data, error, isLoading, mutate } = useSWR<FeedResponse>(
    channelId
      ? `/api/videos?channelId=${channelId}${nocache ? '&nocache=true' : ''}`
      : null,
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      focusThrottleInterval: 300000, // 5 minutes
      dedupingInterval: 60000, // 1 minute
    }
  );

  // Reset nocache after fetch attempt
  useEffect(() => {
    if (nocache && data) {
      setNocache(false);
    }
  }, [data, nocache]);

  // Videos to display (all videos from API)
  const allVideos = data?.videos || [];

  // Filter videos based on search term
  const filteredVideos = React.useMemo(() => {
    let filtered = allVideos;

    // Apply search filter
    if (searchTerm.trim()) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (video) =>
          video.title.toLowerCase().includes(searchLower) ||
          video.description.toLowerCase().includes(searchLower) ||
          video.channelName.toLowerCase().includes(searchLower)
      );
    }

    // Apply sort
    const sorted = [...filtered];
    switch (sortBy) {
      case 'oldest':
        sorted.sort((a, b) => a.publishedAt.getTime() - b.publishedAt.getTime());
        break;
      case 'title':
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'newest':
      default:
        sorted.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
    }

    return sorted;
  }, [allVideos, searchTerm, sortBy]);

  // Paginate displayed videos (for infinite scroll)
  const displayedVideos = filteredVideos.slice(0, displayedCount);
  const hasMoreVideos = displayedCount < filteredVideos.length;

  // Handle infinite scroll - load more videos
  const handleLoadMore = useCallback(() => {
    setDisplayedCount((prev) => Math.min(prev + VIDEOS_PER_PAGE, filteredVideos.length));
  }, [filteredVideos.length]);

  // Reset pagination when search/sort changes
  useEffect(() => {
    setDisplayedCount(VIDEOS_PER_PAGE);
  }, [searchTerm, sortBy]);

  // Intersection observer for infinite scroll
  const observerTarget = useInfiniteScroll({
    onLoadMore: handleLoadMore,
    isLoading: false,
    hasMore: hasMoreVideos,
    threshold: 0.1,
  });

  // Get featured video (latest/newest)
  const featuredVideo = filteredVideos[0] || null;

  // Handle video card click
  const handleVideoPlay = useCallback((video: Video) => {
    setSelectedVideo(video);
    setIsPlayerOpen(true);
  }, []);

  // Handle refresh
  const handleRefresh = useCallback(() => {
    setNocache(true);
    mutate();
  }, [mutate]);

  // Error state
  if (error) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Header
          appName={appName}
          organizationName={organizationName}
          onRefresh={handleRefresh}
          isRefreshing={isLoading}
        />

        <main className="flex-1">
          <div className="container-custom py-12">
            {error.message?.includes('Missing required parameter') ? (
              <ErrorDisplay
                title="Configuration Error"
                message={`Missing YouTube channel ID. Please set NEXT_PUBLIC_YOUTUBE_CHANNEL_ID environment variable.`}
                error={error}
              />
            ) : error.message?.includes('Invalid channel ID') ? (
              <ErrorDisplay
                title="Invalid Channel ID"
                message="The provided channel ID format is invalid. Please check your configuration."
                error={error}
                onRetry={handleRefresh}
                isRetrying={isLoading}
              />
            ) : (
              <ErrorDisplay
                title="Failed to Load Videos"
                message={`Could not fetch videos from YouTube. ${error.message}`}
                error={error}
                onRetry={handleRefresh}
                isRetrying={isLoading}
              />
            )}
          </div>
        </main>

        <Footer organizationName={organizationName} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <Header
        appName={appName}
        organizationName={organizationName}
        onRefresh={handleRefresh}
        isRefreshing={isLoading}
      />

      {/* Main content */}
      <main className="flex-1">
        <div className="container-custom py-8 md:py-12 space-y-8 md:space-y-12">
          {/* Featured video hero section */}
          {isLoading ? (
            <HeroSkeleton />
          ) : (
            featuredVideo && (
              <FeaturedVideoHero
                video={featuredVideo}
                onPlay={handleVideoPlay}
              />
            )
          )}

          {/* Search and filter section */}
          {!isLoading && allVideos.length > 0 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                  All Sermons
                </h2>
                <p className="text-slate-600">
                  Browse our complete collection of sermons and teachings
                </p>
              </div>

              <SearchFilter
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                sortBy={sortBy}
                onSortChange={setSortBy}
                resultCount={filteredVideos.length}
                isLoading={isLoading}
              />
            </div>
          )}

          {/* Videos grid */}
          {isLoading ? (
            <LoadingSkeletonStaggered count={6} />
          ) : displayedVideos.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-responsive">
                {displayedVideos.map((video, index) => (
                  <div
                    key={video.id}
                    style={{
                      animation: `fadeInUp 0.6s ease-out ${index * 0.05}s both`,
                    }}
                  >
                    <VideoCard
                      video={video}
                      onPlay={handleVideoPlay}
                      isLatest={video.isLatest && index === 0}
                    />
                  </div>
                ))}
              </div>

              {/* Results info */}
              <div className="text-center pt-8 text-slate-600">
                <p className="text-sm">
                  Showing {displayedVideos.length} of {filteredVideos.length} sermons
                </p>
              </div>

              {/* Infinite scroll loader */}
              {hasMoreVideos && (
                <div
                  ref={observerTarget}
                  className="flex justify-center items-center py-12"
                >
                  <div className="flex items-center gap-2 text-slate-600">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200" />
                    <span className="ml-3 text-sm">Loading more sermons...</span>
                  </div>
                </div>
              )}

              {/* End of list message */}
              {!hasMoreVideos && displayedVideos.length > 0 && (
                <div className="text-center py-12 text-slate-600">
                  <p className="text-sm font-medium">
                    ✨ You've reached the end of our sermon library
                  </p>
                </div>
              )}
            </>
          ) : filteredVideos.length > 0 ? (
            <EmptyState isSearching={searchTerm.length > 0} />
          ) : (
            <EmptyState />
          )}
        </div>
      </main>

      {/* Video player modal */}
      <VideoPlayerModal
        video={selectedVideo}
        isOpen={isPlayerOpen}
        onClose={() => setIsPlayerOpen(false)}
      />

      {/* Footer */}
      <Footer organizationName={organizationName} />
    </div>
  );
}
