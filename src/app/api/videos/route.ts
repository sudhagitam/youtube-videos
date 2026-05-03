/**
 * API Route: GET /api/videos
 * Fetches and caches YouTube RSS feed data
 * 
 * Query Parameters:
 * - channelId: YouTube channel ID (required)
 * - nocache: if true, bypasses cache and forces fresh fetch
 * 
 * Response:
 * {
 *   videos: Video[],
 *   lastUpdated: ISO string,
 *   totalVideos: number,
 *   fromCache: boolean
 * }
 */

import { NextRequest, NextResponse } from 'next/server';
import { parseFeed, clearCache } from '@/lib/rss-parser';
import { Video, FeedResponse } from '@/types';

// Cache storage for this API route
interface ApiCache {
  data: Video[];
  timestamp: number;
}

const apiCache = new Map<string, ApiCache>();

export async function GET(request: NextRequest) {
  try {
    // Get channel ID from query parameters
    const { searchParams } = new URL(request.url);
    const channelId = searchParams.get('channelId');
    const noCache = searchParams.get('nocache') === 'true';

    if (!channelId) {
      return NextResponse.json(
        { error: 'Missing required parameter: channelId' },
        { status: 400 }
      );
    }

    // Validate channel ID format (simple validation)
    if (!/^[a-zA-Z0-9_-]{20,}$/.test(channelId) && !channelId.includes('UC')) {
      return NextResponse.json(
        { error: 'Invalid channel ID format' },
        { status: 400 }
      );
    }

    // Check API-level cache
    const cacheKey = channelId;
    const cachedData = apiCache.get(cacheKey);
    const cacheAge = cachedData ? Date.now() - cachedData.timestamp : null;
    const cacheValid = cacheAge !== null && cacheAge < 5 * 60 * 1000; // 5 minute cache

    if (cachedData && cacheValid && !noCache) {
      console.log(
        `[API] Serving from API cache (age: ${Math.round(cacheAge! / 1000)}s)`
      );

      const response: FeedResponse = {
        videos: cachedData.data,
        lastUpdated: new Date(cachedData.timestamp),
        totalVideos: cachedData.data.length,
      };

      // Set cache headers
      return NextResponse.json(response, {
        headers: {
          'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
          'Content-Type': 'application/json',
        },
      });
    }

    // Force cache clear if requested
    if (noCache) {
      clearCache(channelId);
      console.log('[API] Cache cleared, forcing fresh fetch');
    }

    // Fetch fresh data
    const videos = await parseFeed(channelId);

    // Update API cache
    apiCache.set(cacheKey, {
      data: videos,
      timestamp: Date.now(),
    });

    const response: FeedResponse = {
      videos,
      lastUpdated: new Date(),
      totalVideos: videos.length,
    };

    // Set cache headers for browser and CDN
    return NextResponse.json(response, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
        'Content-Type': 'application/json',
        'X-Cache': 'MISS',
      },
    });
  } catch (error) {
    console.error('[API] Error fetching videos:', error);

    const errorMessage = error instanceof Error ? error.message : 'Unknown error';

    return NextResponse.json(
      {
        error: 'Failed to fetch videos',
        message: errorMessage,
        videos: [],
        totalVideos: 0,
      },
      {
        status: 500,
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Content-Type': 'application/json',
        },
      }
    );
  }
}

/**
 * POST endpoint to manually clear cache
 * Useful for admin operations
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { channelId, action } = body;

    if (action === 'clear-cache') {
      if (channelId) {
        apiCache.delete(channelId);
        clearCache(channelId);
        return NextResponse.json({
          success: true,
          message: `Cache cleared for channel: ${channelId}`,
        });
      } else {
        apiCache.clear();
        clearCache();
        return NextResponse.json({
          success: true,
          message: 'All caches cleared',
        });
      }
    }

    if (action === 'get-stats') {
      return NextResponse.json({
        apiCacheSize: apiCache.size,
        cacheEntries: Array.from(apiCache.entries()).map(([key, value]) => ({
          channelId: key,
          videosCount: value.data.length,
          age: Math.round((Date.now() - value.timestamp) / 1000),
        })),
      });
    }

    return NextResponse.json(
      { error: 'Unknown action' },
      { status: 400 }
    );
  } catch (error) {
    console.error('[API] POST error:', error);
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    );
  }
}
