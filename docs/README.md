# YouTube RSS Feed Video Display Application

A modern, production-ready Next.js application that displays videos from any YouTube channel using its RSS feed. Perfect for churches, content creators, and organizations wanting to showcase their sermon series or video content without requiring a YouTube API key.

## 🎯 Features

### Core Functionality
- ✅ **RSS Feed Integration**: Fetches videos directly from YouTube RSS feed (no API key needed)
- ✅ **Auto-updating Content**: Automatically refreshes feed data with 5-minute caching
- ✅ **Responsive Design**: Mobile-first, beautiful UI that works on all devices
- ✅ **Video Search**: Find sermons by title, description, or channel name
- ✅ **Advanced Filtering**: Sort by newest, oldest, or alphabetical order
- ✅ **Featured Sermon**: Latest video highlighted in hero section
- ✅ **Embedded Player**: YouTube iframe player with fullscreen support
- ✅ **Modal Display**: Click video to play in elegant modal overlay
- ✅ **Loading States**: Skeleton screens for excellent perceived performance
- ✅ **Error Handling**: Graceful error messages with troubleshooting steps

### Technical Excellence
- ✅ **Server-Side Rendering (SSR)**: Fast initial page load
- ✅ **Intelligent Caching**: 5-minute cache with SWR revalidation
- ✅ **TypeScript**: Full type safety throughout the application
- ✅ **Optimized Images**: YouTube thumbnails with Next.js Image optimization
- ✅ **SEO-Ready**: Meta tags, Open Graph, schema.org JSON-LD
- ✅ **Accessibility**: WCAG 2.1 compliant, keyboard navigation, focus management
- ✅ **Performance**: Lazy loading, code splitting, optimized bundles
- ✅ **Progressive Enhancement**: Works without JavaScript (graceful degradation)

### Design
- 🎨 **Modern Aesthetics**: Clean, elegant, church-appropriate design
- 🎨 **Tailwind CSS**: Fully styled with custom theme and colors
- 🎨 **Smooth Animations**: CSS transitions and micro-interactions
- 🎨 **Dark/Light Support**: Responsive color scheme
- 🎨 **Custom Icons**: Lucide React icons for consistent UI

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (or use nvm)
- npm or yarn
- A YouTube channel with public videos
- Your YouTube channel ID (find it: https://www.youtube.com/c/YOUR_CHANNEL/about)

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd youtube-rss-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
# Copy the example file
cp .env.example .env.local

# Edit .env.local and add your YouTube channel ID
# NEXT_PUBLIC_YOUTUBE_CHANNEL_ID=UCxxxxxxxxxxxxxxxxxxxxxxxx
```

To find your YouTube Channel ID:
- Go to https://www.youtube.com/@YOUR_CHANNEL/about
- Look in the browser URL bar for the channel ID (format: UCxxxxxxxxxxxxxxxxxxxxxx)
- Or check the HTML source for "channel_id" or "browseId"

4. **Start the development server**
```bash
npm run dev
```

5. **Open in browser**
Visit `http://localhost:3000`

## 📁 Project Structure

```
youtube-rss-app/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── videos/
│   │   │       └── route.ts          # API endpoint for RSS parsing
│   │   ├── layout.tsx                # Root layout with metadata
│   │   └── page.tsx                  # Main page component
│   ├── components/
│   │   ├── Header.tsx                # Navigation and branding
│   │   ├── Footer.tsx                # Footer with links
│   │   ├── VideoCard.tsx             # Individual video card
│   │   ├── VideoPlayerModal.tsx      # YouTube player modal
│   │   ├── FeaturedVideoHero.tsx     # Featured sermon section
│   │   ├── SearchFilter.tsx          # Search and sort controls
│   │   ├── LoadingSkeleton.tsx       # Loading placeholders
│   │   ├── ErrorDisplay.tsx          # Error and empty states
│   │   └── index.ts                  # Component exports
│   ├── lib/
│   │   └── rss-parser.ts            # RSS parsing utility
│   ├── types/
│   │   └── index.ts                 # TypeScript types
│   └── styles/
│       └── globals.css              # Global styles
├── public/                          # Static assets
├── .env.example                     # Environment variables template
├── .gitignore                       # Git ignore rules
├── .eslintrc.json                   # ESLint configuration
├── next.config.js                   # Next.js configuration
├── tailwind.config.js               # Tailwind CSS config
├── tsconfig.json                    # TypeScript config
├── package.json                     # Dependencies
└── README.md                        # Documentation

```

## 🔧 Configuration

### Environment Variables

Create `.env.local` with these variables:

```env
# Required
NEXT_PUBLIC_YOUTUBE_CHANNEL_ID=UCxxxxxxxxxxxxxxxxxxxxxxxx

# Optional (customize for your organization)
NEXT_PUBLIC_APP_NAME=Sermon Videos
NEXT_PUBLIC_ORGANIZATION_NAME=Your Church Name

# Cache duration in seconds (default: 300 = 5 minutes)
NEXT_PUBLIC_CACHE_DURATION=300

# API base URL (default: http://localhost:3000)
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
```

### How to Find Your YouTube Channel ID

**Method 1: From YouTube about page**
1. Go to your YouTube channel
2. Click "About" tab
3. Look for the channel ID link below the channel name
4. Format: `@YourChannelName` or `UCxxxxxxxxxxxxxxxxxxxxxxxx`

**Method 2: From URL**
- Your channel URL: `https://www.youtube.com/@YourChannel/about`
- Or classic URL: `https://www.youtube.com/channel/UCxxxxxxxxxxxxxxxxxxxxxxxx`
- The ID is the part after `/channel/`

**Method 3: From HTML source**
```bash
curl https://www.youtube.com/c/YOUR_CHANNEL | grep -o '"channelId":"[^"]*' | cut -d'"' -f4
```

## 🛠️ Development

### Build for production
```bash
npm run build
npm run start
```

### Lint code
```bash
npm run lint
```

### Key Dependencies
- **Next.js 14**: React framework with SSR and API routes
- **React 18**: UI library
- **Tailwind CSS 3**: Utility-first CSS framework
- **SWR**: Data fetching with caching
- **xml2js**: XML/RSS parsing
- **Lucide React**: Icon library
- **TypeScript**: Type safety

## 📱 Responsive Design

The application is fully responsive:
- **Mobile** (320px - 640px): Single column grid
- **Tablet** (641px - 1024px): Two column grid
- **Desktop** (1025px+): Three column grid

## ♿ Accessibility

- WCAG 2.1 Level AA compliance
- Keyboard navigation (Tab, Enter, Escape)
- Screen reader friendly
- Focus management in modals
- Semantic HTML
- ARIA labels and roles
- Color contrast ratios > 4.5:1

## 🚀 Deployment

### Deploy on Vercel (Recommended)

Vercel is the perfect platform for Next.js applications.

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/youtube-rss-app.git
git push -u origin main
```

2. **Connect to Vercel**
- Go to https://vercel.com/new
- Import your GitHub repository
- Add environment variables:
  - `NEXT_PUBLIC_YOUTUBE_CHANNEL_ID`: Your channel ID
  - `NEXT_PUBLIC_APP_NAME`: Your app name
  - `NEXT_PUBLIC_ORGANIZATION_NAME`: Your organization name
- Click "Deploy"

3. **Custom Domain (optional)**
- Go to Vercel project settings
- Add custom domain
- Update DNS records according to Vercel instructions

### Deploy on Other Platforms

**Netlify**
```bash
npm run build
# Deploy the .next folder as static site
```

**Docker Deployment**
```bash
docker build -t youtube-rss-app .
docker run -p 3000:3000 youtube-rss-app
```

**Traditional VPS/Server**
```bash
npm run build
npm start
```

## 🔄 How It Works

### RSS Parsing Flow

```
YouTube Channel
     ↓
RSS Feed URL (https://www.youtube.com/feeds/videos.xml?channel_id=UC...)
     ↓
Server-side parsing (xml2js)
     ↓
Extract: title, thumbnail, URL, publish date, description
     ↓
Cache for 5 minutes
     ↓
Return JSON to frontend
     ↓
Display in responsive grid with search/filter
```

### Data Flow

```
User Browser
    ↓
Next.js Frontend (React)
    ↓
API Route (/api/videos)
    ↓
RSS Parser (rss-parser.ts)
    ↓
YouTube RSS Feed
    ↓
Parse & Cache
    ↓
Return videos JSON
    ↓
Display with VideoCard components
```

## 🎨 Customization

### Colors and Theme

Edit `tailwind.config.js` to customize:
- Primary color (purple/blue)
- Accent color (gold)
- Typography (fonts)
- Spacing and sizes

### Styling

Global styles in `src/styles/globals.css`:
- CSS custom properties (CSS variables)
- Animation definitions
- Utility classes
- Responsive typography

### Components

Each component is self-contained and reusable:
```tsx
import { VideoCard } from '@/components';

<VideoCard
  video={video}
  onPlay={handlePlay}
  isLatest={true}
/>
```

## 🐛 Troubleshooting

### "Missing required parameter: channelId"
- Add `NEXT_PUBLIC_YOUTUBE_CHANNEL_ID` to `.env.local`
- Ensure the format is correct (starts with `UC`)

### "Invalid channel ID format"
- Channel ID must be alphanumeric, underscore, or dash
- Usually starts with `UC` (20+ characters)
- Visit https://www.youtube.com/@YourChannel to verify

### No videos displaying
- Ensure channel has public videos
- Check that RSS feed is enabled for the channel
- Try refreshing (button in header)
- Check browser console for errors

### Videos taking a long time to load
- First load fetches from YouTube (may take 5-10 seconds)
- Subsequent loads use cache (instant)
- Click refresh button to force fresh fetch

### Thumbnail images not loading
- YouTube might rate-limit thumbnail requests
- This is temporary; just refresh the page
- Consider CDN for production use

## 📊 Performance Metrics

### Target Metrics
- First Contentful Paint (FCP): < 1s
- Largest Contentful Paint (LCP): < 2.5s
- Cumulative Layout Shift (CLS): < 0.1
- Time to Interactive (TTI): < 3.5s

### Optimization Techniques
- Image optimization with Next.js Image
- Lazy loading for off-screen images
- Code splitting per route
- SWR for efficient data fetching
- Gzip compression
- CDN caching headers

## 📝 License

MIT License - Feel free to use for personal or commercial projects.

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📧 Support

For issues or questions:
1. Check troubleshooting section
2. Review GitHub issues
3. Create a new issue with details

## 🙏 Credits

Built with:
- Next.js by Vercel
- React by Meta
- Tailwind CSS
- YouTube
- Open source community

---

**Happy streaming!** 🎬

For more information, visit:
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [YouTube RSS Documentation](https://www.youtube.com/feeds/videos.xml?channel_id=YOUR_CHANNEL_ID)
