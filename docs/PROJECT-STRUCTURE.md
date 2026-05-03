# 📁 Project Structure Guide

## Complete File Organization

```
youtube-rss-app/
│
├── 📄 START-HERE FILES (Read these first!)
│   ├── 00-START-HERE.md          ← Begin here! Overview of everything
│   ├── QUICKSTART.md              ← Get running in 5 minutes
│   ├── README.md                  ← Full feature documentation
│   ├── ARCHITECTURE.md            ← Technical deep-dive
│   └── DEPLOYMENT.md              ← How to deploy
│
├── 🔧 CONFIGURATION FILES
│   ├── package.json               ← Dependencies and scripts
│   ├── tsconfig.json              ← TypeScript configuration
│   ├── next.config.js             ← Next.js settings
│   ├── tailwind.config.js         ← Tailwind CSS theme
│   ├── postcss.config.js          ← PostCSS settings
│   ├── vercel.json                ← Vercel deployment config
│   ├── .eslintrc.json             ← Code quality rules
│   ├── .env.example               ← Environment template
│   └── .gitignore                 ← Git ignore rules
│
├── 📂 src/ (Source Code)
│   │
│   ├── 📂 app/ (Next.js App Router)
│   │   ├── layout.tsx             ← Root layout with metadata
│   │   ├── page.tsx               ← Main homepage
│   │   └── 📂 api/
│   │       └── 📂 videos/
│   │           └── route.ts       ← API: GET /api/videos
│   │
│   ├── 📂 components/ (React Components)
│   │   ├── Header.tsx             ← Navigation bar
│   │   ├── Footer.tsx             ← Footer section
│   │   ├── VideoCard.tsx          ← Individual video card
│   │   ├── VideoPlayerModal.tsx   ← YouTube player modal
│   │   ├── FeaturedVideoHero.tsx  ← Featured sermon section
│   │   ├── SearchFilter.tsx       ← Search and sort controls
│   │   ├── LoadingSkeleton.tsx    ← Loading animations
│   │   ├── ErrorDisplay.tsx       ← Error and empty states
│   │   └── index.ts               ← Component exports
│   │
│   ├── 📂 lib/ (Utilities)
│   │   └── rss-parser.ts          ← RSS feed parsing logic
│   │
│   ├── 📂 types/ (TypeScript Types)
│   │   └── index.ts               ← Type definitions
│   │
│   └── 📂 styles/ (CSS)
│       └── globals.css            ← Global styles
│
└── 📂 public/ (Optional - Static Assets)
    └── (favicon, images, etc.)


TOTAL: 25+ Files | ~3,500 Lines of Code | TypeScript + React + Node.js
```

## File Purpose Quick Reference

### 📚 Documentation (Start Here!)

| File | Purpose | Read Time |
|------|---------|-----------|
| 00-START-HERE.md | Complete overview | 5 min |
| QUICKSTART.md | Setup in 5 minutes | 3 min |
| README.md | Full features & setup | 15 min |
| ARCHITECTURE.md | Technical details | 20 min |
| DEPLOYMENT.md | Deploy to production | 15 min |

### ⚙️ Configuration

| File | Purpose |
|------|---------|
| package.json | All dependencies and scripts |
| tsconfig.json | TypeScript compiler options |
| next.config.js | Next.js behavior and optimization |
| tailwind.config.js | CSS colors, fonts, theme |
| postcss.config.js | CSS processing pipeline |
| vercel.json | Vercel deployment settings |
| .env.example | Template for environment variables |
| .eslintrc.json | Code quality and linting rules |
| .gitignore | Files to exclude from Git |

### 🎨 Frontend Components

| File | What It Does | Lines |
|------|-------------|-------|
| Header.tsx | Top navigation bar | ~100 |
| Footer.tsx | Bottom footer section | ~120 |
| VideoCard.tsx | Individual video card in grid | ~150 |
| VideoPlayerModal.tsx | YouTube embedded player | ~180 |
| FeaturedVideoHero.tsx | Large featured sermon section | ~200 |
| SearchFilter.tsx | Search input and sort dropdown | ~100 |
| LoadingSkeleton.tsx | Loading placeholders | ~150 |
| ErrorDisplay.tsx | Error and empty state messages | ~150 |

### 🔌 API & Logic

| File | What It Does | Lines |
|------|-------------|-------|
| page.tsx | Main page component | ~300 |
| layout.tsx | Root layout and metadata | ~120 |
| route.ts (API) | API endpoint for RSS data | ~180 |
| rss-parser.ts | RSS parsing and caching | ~200 |
| index.ts (types) | TypeScript type definitions | ~80 |

### 🎨 Styling

| File | What It Does |
|------|-------------|
| globals.css | Global CSS, animations, utilities |
| tailwind.config.js | Color palette, fonts, spacing |

## How Files Work Together

### User loads the website

```
Browser
  ↓
layout.tsx (Root HTML)
  ↓
page.tsx (Main content)
  ↓
Header.tsx (Navigation)
  ↓
FeaturedVideoHero.tsx (Latest sermon)
  ↓
SearchFilter.tsx (Search bar)
  ↓
[Grid of VideoCard.tsx × N]
  ↓
Footer.tsx (Bottom section)
```

### User clicks on a video

```
VideoCard.tsx
  ↓ (onClick event)
page.tsx
  ↓ (setState selected video)
VideoPlayerModal.tsx (Opens)
  ↓ (Displays YouTube iframe)
Browser (Shows embedded player)
```

### User searches for videos

```
SearchFilter.tsx (Input change)
  ↓
page.tsx (useState update)
  ↓
useMemo (Filter videos)
  ↓
Re-render grid
  ↓
VideoCard.tsx × (filtered count)
```

### Data loading flow

```
page.tsx
  ↓
useSWR hook
  ↓
GET /api/videos?channelId=...
  ↓
route.ts (API endpoint)
  ↓
rss-parser.ts (Parse RSS)
  ↓
YouTube RSS feed
  ↓
Parse XML
  ↓
Extract video data
  ↓
Return JSON
  ↓
SWR cache
  ↓
Update component
  ↓
Display videos
```

## Development Workflow

### 1. **Setup** (Do once)
```bash
npm install
cp .env.example .env.local
# Edit .env.local with your channel ID
```

### 2. **Development** (Daily)
```bash
npm run dev
# Visit http://localhost:3000
# Edit files, auto-refresh
```

### 3. **Testing** (Before deploy)
```bash
npm run build
npm run lint
npm run start
```

### 4. **Deployment** (When ready)
```bash
git push
# Vercel auto-deploys on push
# Or manually deploy to other platform
```

## Key Concepts

### Client vs Server Components

```typescript
// Client Component (interactive)
'use client'
import { useState } from 'react'

// Used in: VideoCard, VideoPlayerModal, SearchFilter

// Server Component (data fetching)
// Used in: layout.tsx, could add to page.tsx
```

### API Route Pattern

```
Request:  GET /api/videos?channelId=UC...
           ↓
Handler:   route.ts
           ↓
Logic:     rss-parser.ts
           ↓
Response:  { videos: [...], lastUpdated: ... }
```

### Data Flow

```
YouTube RSS Feed (External)
    ↓
Server-side Cache (5 min TTL)
    ↓
API Response
    ↓
SWR Client Cache
    ↓
React State
    ↓
Component Render
    ↓
HTML + CSS + JavaScript
```

## Customization Locations

### Change Branding
→ `.env.local`

### Change Colors
→ `tailwind.config.js`

### Change Layout
→ `src/app/page.tsx`

### Add Components
→ `src/components/`

### Change API
→ `src/app/api/videos/route.ts`

### Add Styles
→ `src/styles/globals.css`

### Add Types
→ `src/types/index.ts`

## Common Tasks

### Add a new page
1. Create `src/app/about/page.tsx`
2. Add component code
3. App router auto-creates route

### Add a new component
1. Create `src/components/MyComponent.tsx`
2. Export from `src/components/index.ts`
3. Import in page.tsx: `import { MyComponent } from '@/components'`

### Change styling
1. Edit `src/styles/globals.css` for global styles
2. Or edit `tailwind.config.js` for theme
3. Or add `className` to components

### Add new type
1. Add interface in `src/types/index.ts`
2. Import where needed: `import { MyType } from '@/types'`

### Change API response
1. Modify `src/app/api/videos/route.ts`
2. Update types in `src/types/index.ts`
3. Update components that use the data

## File Size Overview

```
Configuration: ~2 KB
Documentation: ~50 KB
Components: ~400 KB
API/Utils: ~50 KB
Styles: ~15 KB
Types: ~5 KB
─────────────
Total: ~520 KB (before dependencies)
```

## Dependencies by Category

### UI & Components
- react
- react-dom
- next

### Styling
- tailwindcss
- autoprefixer
- postcss

### Data & Fetching
- swr
- axios (optional)

### Parsing
- xml2js

### Development
- typescript
- eslint

## Import Aliases

```typescript
// Instead of relative imports:
import Component from '../../../components/VideoCard'

// Use aliases (configured in tsconfig.json):
import { VideoCard } from '@/components'
import { Video } from '@/types'
import { parseFeed } from '@/lib/rss-parser'
```

## Quick Navigation

### Need to understand the app?
→ Start with `00-START-HERE.md`

### Want to set it up?
→ Read `QUICKSTART.md`

### Want all details?
→ Read `README.md`

### Want technical deep-dive?
→ Read `ARCHITECTURE.md`

### Want to deploy?
→ Read `DEPLOYMENT.md`

### Want to modify components?
→ Look in `src/components/`

### Want to change colors/fonts?
→ Edit `tailwind.config.js`

### Want to understand types?
→ See `src/types/index.ts`

### Want to understand data flow?
→ Study `src/app/api/videos/route.ts` and `src/lib/rss-parser.ts`

---

**This structure is organized for:**
✅ Easy navigation
✅ Clear separation of concerns
✅ Scalability
✅ Best practices
✅ Team collaboration
✅ Production readiness
