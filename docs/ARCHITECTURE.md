# Architecture & Implementation Guide

## System Architecture

### High-Level Overview

```
┌─────────────────────────────────────────────────────────┐
│                  User Browser                            │
├─────────────────────────────────────────────────────────┤
│  Next.js Frontend (React 18)                            │
│  ├─ Page Component (Client-side)                        │
│  ├─ Video Grid, Search, Filter                          │
│  └─ Video Player Modal                                  │
├─────────────────────────────────────────────────────────┤
│  SWR Data Fetching Layer                                │
│  ├─ Automatic caching                                   │
│  ├─ Revalidation on demand                              │
│  └─ Deduplication                                       │
├─────────────────────────────────────────────────────────┤
│  API Routes (/api/videos)                               │
│  ├─ Request validation                                  │
│  ├─ Cache management                                    │
│  └─ Error handling                                      │
├─────────────────────────────────────────────────────────┤
│  RSS Parser Module                                       │
│  ├─ XML parsing (xml2js)                                │
│  ├─ Data transformation                                 │
│  └─ Thumbnail optimization                              │
├─────────────────────────────────────────────────────────┤
│  Server-Side Cache                                       │
│  └─ 5-minute TTL                                         │
├─────────────────────────────────────────────────────────┤
│  External: YouTube RSS Feed                              │
│  └─ https://www.youtube.com/feeds/videos.xml            │
└─────────────────────────────────────────────────────────┘
```

## Component Architecture

### Page Component Flow

```
HomePage
├── useState (video selection, search, sort)
├── useSWR (data fetching)
├── useCallback (event handlers)
├── useEffect (cache management)
│
├── Header
│   ├── Logo and branding
│   └── Refresh button
│
├── Main Content
│   ├── FeaturedVideoHero (if videos exist)
│   │   ├── Latest video thumbnail
│   │   ├── Title and description
│   │   └── CTA buttons
│   │
│   ├── SearchFilter
│   │   ├── Search input
│   │   └── Sort dropdown
│   │
│   └── Video Grid
│       ├── VideoCard × N
│       │   ├── Thumbnail
│       │   ├── Title
│       │   ├── Metadata
│       │   └── Hover effects
│       │
│       ├── LoadingSkeleton (loading state)
│       ├── ErrorDisplay (error state)
│       └── EmptyState (no results)
│
├── VideoPlayerModal
│   ├── Backdrop
│   ├── Player container
│   ├── YouTube iframe
│   └── Description section
│
└── Footer
    ├── About section
    ├── Quick links
    └── Social connections
```

## Data Flow Diagram

### Initial Load Flow

```
1. User opens site
2. Browser requests /
3. Next.js renders layout
4. Page component loads
5. useSWR hook initializes
6. API request: GET /api/videos?channelId=...
7. API route receives request
8. Check API cache (in-memory)
   - If valid & cached → return cached data
   - If expired or missing → fetch from RSS
9. RSS Parser:
   - Fetch RSS feed from YouTube
   - Parse XML with xml2js
   - Extract video data
   - Format and validate
   - Update server cache
10. Return JSON to frontend
11. React updates component
12. Display videos with animations
```

### Search & Filter Flow

```
User types search term
    ↓
React useState updates
    ↓
useMemo recalculates filtered list
    ↓
Component re-renders
    ↓
Displays filtered videos with animation
```

## API Route Details

### GET /api/videos

**Request:**
```http
GET /api/videos?channelId=UCxxxxxxxx&nocache=false
```

**Query Parameters:**
- `channelId` (required): YouTube channel ID
- `nocache` (optional): Force fresh fetch if "true"

**Response:**
```json
{
  "videos": [
    {
      "id": "video_id",
      "title": "Video Title",
      "description": "...",
      "thumbnail": "https://i.ytimg.com/vi/...",
      "url": "https://youtube.com/watch?v=...",
      "publishedAt": "2024-01-15T10:30:00Z",
      "publishedAtFormatted": "Jan 15, 2024",
      "channelName": "Channel Name",
      "isLatest": true
    }
  ],
  "lastUpdated": "2024-01-15T15:30:00Z",
  "totalVideos": 42
}
```

**Error Response:**
```json
{
  "error": "Failed to fetch videos",
  "message": "Invalid channel ID format",
  "videos": [],
  "totalVideos": 0
}
```

**Cache Headers:**
```
Cache-Control: public, s-maxage=300, stale-while-revalidate=600
Content-Type: application/json
```

## Caching Strategy

### Three-Layer Caching

**Layer 1: Server-side Cache (RSS Parser)**
- Location: In-memory Map in `rss-parser.ts`
- TTL: 5 minutes (300 seconds)
- Benefits: Prevent repeated YouTube requests

**Layer 2: API Route Cache**
- Location: In-memory Map in `api/videos/route.ts`
- TTL: 5 minutes
- Benefits: Fast API responses

**Layer 3: Browser/CDN Cache**
- Headers: `s-maxage=300, stale-while-revalidate=600`
- TTL: 5 minutes + 10 minute stale
- Benefits: Global distribution on Vercel

**Layer 4: SWR Client Cache**
- Deduplication: 1 minute
- Revalidation: On focus or demand
- Benefits: Zero network requests for duplicate queries

### Cache Invalidation

```typescript
// Manual refresh button
onClick={() => {
  setNocache(true);
  mutate(); // Trigger SWR revalidation
}}

// API side: set nocache=true parameter
GET /api/videos?channelId=...&nocache=true
// → Skips cache check, forces fresh RSS fetch
```

## Error Handling Strategy

### Error Types & Responses

**Configuration Error**
```
Missing NEXT_PUBLIC_YOUTUBE_CHANNEL_ID
→ Display: Configuration Error message
→ Action: User adds env variable
```

**Invalid Channel ID**
```
Channel ID doesn't match pattern
→ Display: Invalid Channel ID message
→ Action: User verifies channel ID
→ Link: Helper to find channel ID
```

**Network Error**
```
Cannot reach YouTube
→ Display: Failed to Load Videos
→ Action: Retry button
→ Info: Troubleshooting tips
```

**Parse Error**
```
Invalid RSS format
→ Display: Feed parsing error
→ Action: Retry with backoff
→ Fallback: Show cached data if available
```

### Graceful Degradation

```
If API fails:
  ├─ Show error message
  ├─ Display last cached data (if available)
  ├─ Provide retry button
  └─ Show troubleshooting tips

If fetch fails:
  ├─ Catch error in try/catch
  ├─ Log to console
  ├─ Return 500 error response
  └─ Frontend displays ErrorDisplay component

If parse fails:
  ├─ Validate XML structure
  ├─ Check required fields
  ├─ Use defaults for missing data
  └─ Continue with partial data
```

## Performance Optimizations

### Image Optimization

```typescript
// Next.js Image component
<Image
  src={video.thumbnail}
  alt={video.title}
  fill
  className="object-cover"
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
  priority={isLatest} // Preload featured image
/>
```

**Benefits:**
- Automatic format selection (WebP, AVIF)
- Responsive image loading
- Lazy loading for off-screen images
- Size optimization per breakpoint

### Code Splitting

```typescript
// Dynamic imports for heavy components
const VideoPlayerModal = dynamic(
  () => import('./VideoPlayerModal'),
  { loading: () => <LoadingSkeleton /> }
);
```

### SWR Optimization

```typescript
useSWR(url, fetcher, {
  revalidateOnFocus: false,    // Don't refetch on focus
  dedupingInterval: 60000,     // 1 min deduplication
  focusThrottleInterval: 300000, // 5 min between refetches
})
```

## Security Considerations

### Input Validation

```typescript
// Validate channel ID format
if (!/^[a-zA-Z0-9_-]{20,}$/.test(channelId)) {
  throw new Error('Invalid channel ID format');
}

// Validate URL parameters
if (!url.startsWith('https://')) {
  throw new Error('Invalid URL');
}
```

### Content Security Policy

```
Content-Security-Policy:
  default-src 'self'
  script-src 'self' 'unsafe-eval' https://www.youtube.com
  iframe-src https://www.youtube.com https://www.youtube-nocookie.com
  img-src 'self' https: data:
  style-src 'self' 'unsafe-inline'
```

### XSS Prevention

```typescript
// Never use innerHTML
// ❌ dangerouslySetInnerHTML
// ✅ Use React components

// Escape user input
<h3>{video.title}</h3> // Automatically escaped

// Sanitize external URLs
const url = new URL(videoUrl); // Validates URL
```

## Testing Strategy

### Unit Tests

```typescript
// Test RSS parser
describe('RSS Parser', () => {
  test('should parse valid feed', async () => {
    const videos = await parseFeed('UCxxxxxxx');
    expect(videos).toHaveLength(10);
    expect(videos[0]).toHaveProperty('title');
  });
});
```

### Integration Tests

```typescript
// Test API route
describe('GET /api/videos', () => {
  test('should return videos for valid channel', async () => {
    const res = await fetch('/api/videos?channelId=UC...');
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.videos).toBeDefined();
  });
});
```

### E2E Tests

```typescript
// Test user flow
describe('User Flow', () => {
  test('should search videos', async () => {
    // Load page
    // Type in search
    // See filtered results
    // Click video
    // See player
  });
});
```

## SEO & Meta Tags

### Open Graph

```html
<meta property="og:title" content="Sermon Videos | Your Church" />
<meta property="og:description" content="Watch sermons..." />
<meta property="og:image" content="https://..." />
<meta property="og:type" content="website" />
```

### Twitter Card

```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Sermon Videos" />
<meta name="twitter:image" content="https://..." />
```

### Schema.org JSON-LD

```json
{
  "@context": "https://schema.org",
  "@type": "VideoCollection",
  "name": "Sermon Videos",
  "description": "Watch sermons...",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://example.com/?search={search_term}"
  }
}
```

## Monitoring & Analytics

### Essential Metrics

```typescript
// Core Web Vitals
- First Contentful Paint (FCP)
- Largest Contentful Paint (LCP)
- Cumulative Layout Shift (CLS)
- First Input Delay (FID)
- Interaction to Next Paint (INP)

// Custom Events
- Video viewed
- Search performed
- Filter applied
- Play button clicked
```

### Error Tracking

```typescript
try {
  await parseFeed(channelId);
} catch (error) {
  // Log to error tracking service
  console.error('[ERROR]', {
    component: 'VideoGrid',
    channelId,
    error: error.message,
    timestamp: new Date().toISOString(),
  });
}
```

## Scaling Considerations

### For Small Deployments
- Current setup: Sufficient for < 1000 monthly users
- Single Vercel instance
- In-memory caching

### For Medium Deployments
- Add Redis caching
- Database for video metadata
- CDN for thumbnails

### For Large Deployments
- Multiple server instances
- Distributed caching (Redis/Memcached)
- Database (PostgreSQL)
- Message queue for background jobs
- Search engine (Elasticsearch)
- Image optimization service

## Deployment Checklist

- [ ] Environment variables configured
- [ ] Channel ID verified
- [ ] RSS feed accessible
- [ ] Images loading correctly
- [ ] Mobile responsive tested
- [ ] Search/filter working
- [ ] Player modal tested
- [ ] Error states tested
- [ ] Performance optimized (Lighthouse > 90)
- [ ] SEO meta tags added
- [ ] Analytics setup
- [ ] Error tracking setup
- [ ] Custom domain configured
- [ ] HTTPS enabled
- [ ] Cache headers verified

---

**Last Updated**: January 2024
**Version**: 1.0.0
