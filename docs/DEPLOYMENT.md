# 🚀 Deployment Guide

## Prerequisites
- Node.js 18+ installed
- Git repository initialized
- GitHub account (for Vercel)
- YouTube channel with public videos

## Option 1: Deploy on Vercel (Recommended) ⭐

Vercel is the optimal platform for Next.js applications with zero-config deployment.

### Step-by-Step

#### 1. Prepare Your Repository

```bash
# Navigate to your project
cd youtube-rss-app

# Initialize git if needed
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: YouTube RSS feed app"

# Add GitHub as remote
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/youtube-rss-app.git
git push -u origin main
```

#### 2. Create Vercel Account
- Visit: https://vercel.com/signup
- Sign up with GitHub account
- Authorize Vercel to access your GitHub

#### 3. Import Project to Vercel

1. Go to: https://vercel.com/new
2. Select "Import Git Repository"
3. Paste your repository URL
4. Select your GitHub account
5. Confirm project setup
6. Click "Import"

#### 4. Configure Environment Variables

In Vercel dashboard:

1. **Go to Project Settings → Environment Variables**
2. **Add these variables:**

```
NEXT_PUBLIC_YOUTUBE_CHANNEL_ID = UCxxxxxxxxxxxxxxxxxxxxxxxx
NEXT_PUBLIC_APP_NAME = Sermon Videos
NEXT_PUBLIC_ORGANIZATION_NAME = Your Church Name
NEXT_PUBLIC_CACHE_DURATION = 300
```

3. Make sure "Include in Preview Deployments" is checked
4. Click "Save"

#### 5. Deploy

1. Click "Deploy" button
2. Wait for build to complete (2-3 minutes)
3. Click "Visit" to see your site
4. Vercel assigns a `.vercel.app` domain

### Custom Domain on Vercel

1. **In Vercel Dashboard:**
   - Project Settings → Domains
   - Add Domain
   - Enter your domain (e.g., `sermons.yourchurch.com`)

2. **Update DNS Records:**
   - Go to your domain registrar (GoDaddy, Namecheap, etc.)
   - Find DNS settings
   - Add Vercel's DNS records:
     ```
     Name: @ (or blank)
     Type: A
     Value: 76.76.19.132
     
     Name: www
     Type: CNAME
     Value: cname.vercel-dns.com.
     ```
   - Wait 24-48 hours for DNS to propagate

3. **Verify in Vercel:**
   - Check Status in Vercel dashboard
   - Should show "Valid Configuration"

## Option 2: Deploy on Netlify

### Setup

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy
netlify deploy --prod --dir=.next
```

### Via Web Interface

1. Go to: https://netlify.com
2. Select "Add new site"
3. Choose "Import an existing project"
4. Connect GitHub repository
5. Set build command: `npm run build`
6. Set publish directory: `.next`
7. Add environment variables
8. Deploy

## Option 3: Docker Deployment

### Create Dockerfile

```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Runtime stage
FROM node:18-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

EXPOSE 3000
CMD ["npm", "start"]
```

### Build and Run

```bash
# Build image
docker build -t youtube-rss-app .

# Run container
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_YOUTUBE_CHANNEL_ID=UCxxxxxxx \
  youtube-rss-app
```

### Deploy to Docker Hub

```bash
# Tag image
docker tag youtube-rss-app YOUR_USERNAME/youtube-rss-app:latest

# Push to Docker Hub
docker push YOUR_USERNAME/youtube-rss-app:latest
```

## Option 4: Self-Hosted VPS

### Requirements
- VPS (DigitalOcean, Linode, AWS EC2, etc.)
- Node.js 18+
- PM2 or systemd
- Nginx or Apache (reverse proxy)
- SSL certificate (Let's Encrypt)

### Setup Steps

```bash
# 1. SSH into server
ssh root@your-server-ip

# 2. Update system
apt update && apt upgrade -y

# 3. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt install -y nodejs

# 4. Clone repository
git clone https://github.com/YOUR_USERNAME/youtube-rss-app.git
cd youtube-rss-app

# 5. Install dependencies
npm install --production

# 6. Create .env.local
cat > .env.local << EOF
NEXT_PUBLIC_YOUTUBE_CHANNEL_ID=UCxxxxxxx
NEXT_PUBLIC_APP_NAME=Sermon Videos
NEXT_PUBLIC_ORGANIZATION_NAME=Your Church
EOF

# 7. Build
npm run build

# 8. Start with PM2
npm install -g pm2
pm2 start "npm start" --name "youtube-rss-app"
pm2 startup
pm2 save
```

### Setup Nginx Reverse Proxy

```nginx
server {
    listen 80;
    server_name sermons.yourchurch.com;

    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name sermons.yourchurch.com;

    # SSL certificate (Let's Encrypt)
    ssl_certificate /etc/letsencrypt/live/sermons.yourchurch.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/sermons.yourchurch.com/privkey.pem;

    # Security headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # Proxy to Node.js
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        
        # Cache headers
        proxy_cache_valid 200 5m;
        proxy_cache_key "$scheme$request_method$host$request_uri";
    }
}
```

### Install SSL Certificate

```bash
# Install Certbot
apt install -y certbot python3-certbot-nginx

# Get certificate
certbot certbot -d sermons.yourchurch.com

# Auto-renewal
systemctl enable certbot.timer
systemctl start certbot.timer
```

## Option 5: Deploy on Railway

### Steps

1. **Sign up:** https://railway.app
2. **Connect GitHub:** Click "New Project" → "Deploy from GitHub"
3. **Select Repository:** Choose youtube-rss-app
4. **Configure:** 
   - Add environment variables
   - Set build command: `npm run build`
   - Set start command: `npm start`
5. **Deploy:** Click Deploy

## Option 6: Deploy on Render

### Steps

1. **Sign up:** https://render.com
2. **Create Web Service:** Dashboard → New Web Service
3. **Connect GitHub:** Authorize and select repository
4. **Configure:**
   - Environment: Node
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
5. **Environment Variables:** Add NEXT_PUBLIC_* variables
6. **Deploy:** Click "Create Web Service"

## Post-Deployment Checklist

After deploying, verify everything works:

- [ ] **Visit your domain** - Site loads correctly
- [ ] **Check videos display** - Thumbnails and titles show
- [ ] **Test search** - Type a term, see filtered results
- [ ] **Test sorting** - Change sort option
- [ ] **Click video** - Modal opens
- [ ] **Press Escape** - Modal closes
- [ ] **Test mobile** - Open on phone, responsive
- [ ] **Check console** - No JavaScript errors (F12)
- [ ] **Verify performance** - Use Lighthouse audit
- [ ] **Test API endpoint** - Visit `/api/videos?channelId=...`

## Monitoring & Maintenance

### Setup Monitoring

**For Vercel:**
- Analytics: Vercel Dashboard → Analytics
- Error tracking: Vercel's built-in error reporting
- Performance: Vercel Web Analytics

**For Self-Hosted:**
- Use PM2 monitoring: `pm2 monit`
- Setup error alerts with: Sentry, Rollbar
- Monitor with: Datadog, New Relic

### Regular Maintenance

```bash
# Update dependencies monthly
npm update

# Check for security issues
npm audit

# Rebuild if needed
npm run build

# Restart application
pm2 restart youtube-rss-app
```

## Troubleshooting Deployments

### Build Fails: "Cannot find module"

```bash
# Solution
rm -rf node_modules
rm package-lock.json
npm install
```

### Videos Not Showing After Deploy

```
Check:
1. Is NEXT_PUBLIC_YOUTUBE_CHANNEL_ID set?
2. Is the channel ID correct?
3. Are videos public on YouTube?
4. Check /api/videos endpoint directly
5. Look at browser console (F12)
6. Check server logs
```

### SSL Certificate Issues

```bash
# For Let's Encrypt
certbot renew --force-renewal

# Check certificate
openssl s_client -connect sermons.yourchurch.com:443
```

### Performance is Slow

```
Optimize:
1. Enable caching: Check Cache-Control headers
2. Verify DNS: Use GTmetrix to check
3. Check database: Not applicable (RSS only)
4. Monitor memory: Use server tools
5. Use CDN: Vercel has built-in CDN
```

## Cost Estimates

| Platform | Free Tier | Paid | Best For |
|----------|-----------|------|----------|
| Vercel | Yes | $20+/mo | Recommended, easiest |
| Netlify | Yes | $19+/mo | Good alternative |
| Docker | Free | $5-20/mo | Self-hosted |
| VPS | No | $5-20/mo | Full control |
| Railway | No | $5+/mo | Simple, affordable |
| Render | Limited | $7+/mo | Easy deployment |

## Final Steps

1. **Add analytics** (Vercel Analytics, Google Analytics)
2. **Setup error tracking** (Sentry, Rollbar)
3. **Monitor performance** (Lighthouse, WebPageTest)
4. **Add domain email** (Zoho Mail, Google Workspace)
5. **Setup auto-renewal** (SSL certificates)
6. **Document setup** (For your team)
7. **Backup** (Git repository)
8. **Share URL** (With your community!)

---

## Quick Reference: Your Deployment URLs

**After deploying, update these:**

```
App URL: https://your-domain.com
API Endpoint: https://your-domain.com/api/videos
YouTube Channel: https://www.youtube.com/@YourChannel
```

**Share with community:**
```markdown
📺 Watch sermons online: https://your-domain.com
```

Congratulations on your deployment! 🎉
