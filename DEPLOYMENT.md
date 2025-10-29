# Elite AI App Store - Deployment Guide for VPS with cPanel

## Prerequisites

- Node.js 18+ installed on your VPS
- cPanel access
- Supabase account and project
- Domain: eliteaiappstore.com configured

## Step 1: Clone and Install

```bash
cd ~/public_html
git clone https://github.com/aaomp1000/elite-ai-app-store.git elite-ai-app-store
cd elite-ai-app-store
npm install
```

## Step 2: Environment Variables

Create `.env.local` file with your configuration:

```bash
cp env.example.txt .env.local
# Edit .env.local with your values
```

Make sure to set:
- `NEXT_PUBLIC_APP_URL=https://eliteaiappstore.com`

## Step 3: Build the Application

```bash
npm run build
```

## Step 4: Database Setup

1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Run the SQL from `database/schema.sql`

## Step 5: Configure cPanel

### Option A: Using Node.js App Manager (Recommended)

1. In cPanel, go to "Node.js App Manager"
2. Create a new application:
   - Node.js version: 18.x
   - Application root: `~/public_html/elite-ai-app-store`
   - Application URL: `eliteaiappstore.com`
   - Application startup file: `server.js`
   - Application mode: Production

3. Set environment variables in the Node.js App Manager interface

### Option B: Using PM2 (Alternative)

```bash
npm install -g pm2
pm2 start npm --name "elite-ai-app-store" -- start
pm2 save
pm2 startup
```

## Step 6: Setup Reverse Proxy (if needed)

If using Apache, add to `.htaccess`:

```apache
RewriteEngine On
RewriteRule ^(.*)$ http://localhost:3000/$1 [P,L]
```

## Step 7: SSL Certificate

Enable SSL in cPanel to use HTTPS.

## Step 8: Import Tools Dataset

1. Go to `/admin` page
2. Login as admin
3. Upload your CSV file through the import interface

## Troubleshooting

- Check logs: `pm2 logs elite-ai-app-store`
- Restart app: `pm2 restart elite-ai-app-store`
- Check Node.js version: `node --version`
- Verify environment variables are set correctly

## Production Checklist

- [ ] Environment variables configured
- [ ] Database schema created
- [ ] SSL certificate installed
- [ ] Admin account created
- [ ] Tools dataset imported
- [ ] Analytics configured (optional)
- [ ] Backup strategy in place
