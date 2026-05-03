/**
 * RSS Feed Parsing Utility
 * Handles fetching and parsing YouTube RSS feeds with caching
 */

import { parseStringPromise } from 'xml2js';
import { Video, ParsedFeed, CacheData } from '@/types';

// In-memory cache with TTL
interface CacheEntry {
  data: Video[];
  timestamp: number;
}

const feedCache = new Map<string, CacheEntry>();
const CACHE_DURATION = (process.env.NEXT_PUBLIC_CACHE_DURATION || '300') as any;

/**
 * Extract video ID from YouTube URL
 */
function extractVideoId(url: string): string {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
  return match ? match[1] : '';
}

/**
 * Get high-quality thumbnail URL from YouTube
 */
function getThumbnailUrl(videoId: string): string {
  // YouTube thumbnail hierarchy: maxresdefault > sddefault > hqdefault > mqdefault > default
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

/**
 * Format date to readable string
 */
function formatDate(date: Date): string {
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  };
  return date.toLocaleDateString('en-US', options);
}

/**
 * Parse YouTube RSS feed and extract video data
 */
async function parseFeed(channelId: string): Promise<Video[]> {
  try {
    // Check cache first
    const cached = feedCache.get(channelId);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION * 1000) {
      console.log(`[RSS] Using cached data for channel ${channelId}`);
      return cached.data;
    }

    // Construct RSS feed URL
    const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
    
    console.log(`[RSS] Fetching feed from: ${feedUrl}`);
    
    // Fetch RSS feed
    const response = await fetch(feedUrl, {
      // Cache the fetch response at the network level
      headers: {
        'Cache-Control': 'public, max-age=300',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch RSS feed: ${response.status} ${response.statusText}`);
    }

    const xmlText = await response.text();

    // Parse XML
    const parsed = (await parseStringPromise(xmlText)) as any;

    // Handle both RSS and Atom formats
    // Atom format (YouTube uses this)
    if (parsed.feed) {
      const items = parsed.feed.entry || [];
      const channelTitle = parsed.feed.title?.[0] || 'Unknown Channel';

      // Convert Atom entries to video format
      const videos: Video[] = items.map((item: any, index: number) => {
        const videoId = item['yt:videoId']?.[0] || extractVideoId(item.link?.[0]?.$.href || '');
        const videoUrl = item.link?.find((l: any) => l.$?.rel === 'alternate')?.$.href || '';
        const publishedAt = new Date(item.published?.[0] || Date.now());

        return {
          id: videoId,
          title: item.title?.[0] || 'Untitled Video',
          description: item['media:group']?.[0]?.['media:description']?.[0] || '',
          thumbnail: getThumbnailUrl(videoId),
          url: videoUrl,
          publishedAt,
          publishedAtFormatted: formatDate(publishedAt),
          channelName: channelTitle,
          isLatest: index === 0,
        };
      });

      // Sort by publish date (newest first)
      videos.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());

      // Mark the newest as latest
      if (videos.length > 0) {
        videos[0].isLatest = true;
      }

      // Cache the results
      feedCache.set(channelId, {
        data: videos,
        timestamp: Date.now(),
      });

      console.log(`[RSS] Successfully parsed ${videos.length} videos from Atom feed`);
      return videos;
    }

    // RSS format (fallback)
    const channel = parsed.rss?.channel?.[0];
    if (!channel) {
      throw new Error('Invalid RSS feed structure - neither Atom nor RSS format detected');
    }

    const rssItems = channel.item || [];
    const videos: Video[] = rssItems.map((item: any, index: number) => {
      const videoUrl = item.link?.[0] || '';
      const videoId = item['yt:videoId']?.[0] || extractVideoId(videoUrl);
      const publishedAt = new Date(item.pubDate?.[0] || Date.now());

      return {
        id: videoId,
        title: item.title?.[0] || 'Untitled Video',
        description: item.description?.[0] || '',
        thumbnail: getThumbnailUrl(videoId),
        url: videoUrl,
        publishedAt,
        publishedAtFormatted: formatDate(publishedAt),
        channelName: channel.title?.[0] || 'Unknown Channel',
        isLatest: index === 0,
      };
    });

    // Sort by publish date (newest first)
    videos.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());

    // Mark the newest as latest
    if (videos.length > 0) {
      videos[0].isLatest = true;
    }

    // Cache the results
    feedCache.set(channelId, {
      data: videos,
      timestamp: Date.now(),
    });

    console.log(`[RSS] Successfully parsed ${videos.length} videos from RSS feed`);
    return videos;
  } catch (error) {
    console.error('[RSS] Error parsing feed:', error);
    throw new Error(
      error instanceof Error ? error.message : 'Failed to parse RSS feed'
    );
  }
}

/**
 * Clear cache for a specific channel or all channels
 */
function clearCache(channelId?: string): void {
  if (channelId) {
    feedCache.delete(channelId);
    console.log(`[RSS] Cache cleared for channel: ${channelId}`);
  } else {
    feedCache.clear();
    console.log('[RSS] All cache cleared');
  }
}

/**
 * Get cache statistics (useful for debugging)
 */
function getCacheStats() {
  return {
    entriesCount: feedCache.size,
    entries: Array.from(feedCache.entries()).map(([key, value]) => ({
      channelId: key,
      videosCount: value.data.length,
      age: Math.round((Date.now() - value.timestamp) / 1000),
    })),
  };
}

export { parseFeed, clearCache, getCacheStats, CACHE_DURATION };
