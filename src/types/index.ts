/**
 * Core type definitions for the YouTube RSS Feed application
 */

export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  url: string;
  publishedAt: Date;
  publishedAtFormatted: string;
  channelName: string;
  duration?: string;
  viewCount?: number;
  isLatest?: boolean; // Flag for highlighting latest sermon
}

export interface FeedResponse {
  videos: Video[];
  lastUpdated: Date;
  totalVideos: number;
  error?: string;
}

export interface ParsedFeed {
  rss: {
    channel: Array<{
      title: string[];
      description: string[];
      item: Array<{
        title: string[];
        description: string[];
        pubDate: string[];
        link: string[];
        'yt:videoId': string[];
        'media:thumbnail': Array<{
          $: {
            url: string;
          };
        }>;
      }>;
    }>;
  };
}

export interface VideoCardProps {
  video: Video;
  onPlay: (video: Video) => void;
  isLatest?: boolean;
}

export interface VideoGridProps {
  videos: Video[];
  isLoading: boolean;
  onVideoClick: (video: Video) => void;
  searchTerm?: string;
}

export interface PlayerModalProps {
  video: Video | null;
  isOpen: boolean;
  onClose: () => void;
}

export interface LoadingSkeletonProps {
  count?: number;
}

export interface FilterOptions {
  searchTerm: string;
  sortBy: 'newest' | 'oldest' | 'title';
}

export interface CacheData {
  videos: Video[];
  timestamp: number;
  channelId: string;
}
