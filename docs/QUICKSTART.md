# 🚀 Quick Start Guide (5 minutes)

## Step 1: Find Your YouTube Channel ID (1 min)

Go to your YouTube channel:
- URL: `https://www.youtube.com/channel/UC02SnmKdAIz1a-Vt7om9dbQ`
- Look for the channel ID (usually starts with `UC`)
- Or visit: `https://www.youtube.com/account/advanced` and find your channel ID

Example: `UCxxxxxxxxxxxxxxxxxxxxxxxx`

## Step 2: Setup (2 minutes)

```bash
# 1. Copy .env.example to .env.local
cp .env.example .env.local

# 2. Open .env.local and add your channel ID
# NEXT_PUBLIC_YOUTUBE_CHANNEL_ID=UCxxxxxxxxxxxxxxxxxxxxxxxx

# 3. Install dependencies
npm install

# 4. Start dev server
npm run dev
```

## Step 3: Open in Browser (30 seconds)

Visit: `http://localhost:3000`

You should see:
- ✅ Header with your app name
- ✅ Featured latest sermon
- ✅ Grid of all videos
- ✅ Search bar
- ✅ Footer

## Step 4: Test Features (1.5 minutes)

- [ ] Click on a video → Modal opens
- [ ] Press Escape → Modal closes
- [ ] Type in search → Filters videos
- [ ] Click refresh icon → Updates videos
- [ ] Try sort dropdown → Changes order
- [ ] Resize browser → Mobile responsive

## Troubleshooting

**"No videos showing"**
- Check: Does your channel have public videos?
- Check: Is the channel ID correct?
- Try: Click refresh button

**"Module not found: xml2js"**
```bash
npm install
```

**"Cannot find module '@/components'"**
- Make sure you're in the project root
- Try: `npm run dev` again

**"Port 3000 already in use"**
```bash
npm run dev -- -p 3001
```

## Next Steps

### Customize Branding
Edit `.env.local`:
```
NEXT_PUBLIC_APP_NAME=My Videos
NEXT_PUBLIC_ORGANIZATION_NAME=My Church
```

### Deploy to Vercel
1. Push to GitHub
2. Go to `vercel.com/new`
3. Import repository
4. Add environment variables
5. Deploy!

### Add Search Optimization
The search already works! It searches:
- Video titles
- Descriptions
- Channel name

### Customize Colors
Edit `tailwind.config.js` to change:
- Primary color (purple)
- Accent color (gold)
- Fonts (Georgia for display)

## Key Commands

```bash
npm run dev     # Start development
npm run build   # Build for production
npm run start   # Run production build
npm run lint    # Check code quality
```

## File Structure Overview

```
.env.local              ← Your channel ID goes here
src/
  ├── app/
  │   ├── page.tsx        ← Main page
  │   └── api/videos/     ← API endpoint
  ├── components/         ← UI components
  ├── lib/               ← Utilities
  └── styles/            ← Global CSS
```

## Common Customizations

### Change Featured Video Count
In `src/app/page.tsx`, line ~95:
```typescript
const featuredVideo = filteredVideos[0] || null; // First video
```

### Change Cache Duration
In `.env.local`:
```
NEXT_PUBLIC_CACHE_DURATION=300  # seconds (5 minutes)
```

### Add More Columns to Grid
In `src/app/page.tsx`, find:
```typescript
className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
//                                         ↑ Change 3 to 4
```

### Change Colors
In `tailwind.config.js`, edit color definitions:
```javascript
primary: { // Change purple/blue tones
  600: '#7c3aed',
}
accent: { // Change gold tones
  500: '#f59e0b',
}
```

## Performance Checks

```bash
# Build and check bundle size
npm run build

# Lint code
npm run lint

# Check with Lighthouse
# 1. Build: npm run build
# 2. Start: npm run start
# 3. Open Chrome DevTools → Lighthouse
# 4. Run audit
```

## Getting Help

1. **Check README.md** - Full documentation
2. **Check ARCHITECTURE.md** - Technical details
3. **Google the error** - Usually helpful!
4. **Check console** - Browser DevTools (F12)

## You're All Set! 🎉

Your YouTube video display is ready to go!

Next, consider:
- [ ] Deploy to Vercel
- [ ] Add custom domain
- [ ] Share with your community
- [ ] Customize branding
- [ ] Monitor with analytics

Happy streaming! 🎬
