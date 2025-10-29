# Quick Setup Guide - Elite AI App Store

## 1. Install Dependencies

After cloning the repository, install all dependencies:

```bash
npm install
```

## 2. Configure Environment Variables

Copy `env.example.txt` to `.env.local` and fill in your values:

```bash
# Windows PowerShell
Copy-Item env.example.txt .env.local

# Linux/Mac
cp env.example.txt .env.local
```

Then edit `.env.local` with your actual credentials:
- Supabase URL and keys (get from Supabase dashboard)
- SMTP settings (for contact form)
- Set `NEXT_PUBLIC_APP_URL=https://eliteaiappstore.com` for production

## 3. Configure Supabase Authentication

**Important:** In your Supabase dashboard, go to Authentication → URL Configuration and add:

- Site URL: `https://eliteaiappstore.com`
- Redirect URLs: 
  - `https://eliteaiappstore.com/auth/callback`
  - `http://localhost:3000/auth/callback` (for development)

## 4. Set Up Supabase Database

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `database/schema.sql`
4. Run the SQL script to create all tables

## 5. Create Admin User

After creating the database, manually create an admin user:

1. Sign up through the `/auth/signup` page
2. Go to Supabase dashboard → Table Editor → `users`
3. Find your user record
4. Change the `role` field from `user` to `admin`

## 6. Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000

## 7. Import Tools Dataset

1. Login as admin
2. Go to `/admin` page
3. Upload your CSV file with 11,000 tools
4. Tools will be imported and require approval

## CSV Format

Your CSV should have these columns:
- Company/App/Tool Name
- Short Description
- Primary Task
- Applicable Tasks
- Full Description
- Pros
- Cons
- Pricing
- Website URL
- Logo URL (optional)
- Category
- Tags (comma-separated)
- Question 1 through Question 20
- Answer 1 through Answer 20

## Troubleshooting

### Database connection errors
- Verify Supabase URL and keys in `.env.local`
- Check that tables exist in Supabase

### Authentication not working
- Ensure Supabase Authentication is enabled
- Check redirect URLs in Supabase Auth settings match the domain
- For production: `https://eliteaiappstore.com/auth/callback`
- For development: `http://localhost:3000/auth/callback`

### Import fails
- Verify CSV format matches expected columns
- Check file size (may need to split large files)
- Ensure you're logged in as admin

## Production Deployment

See `DEPLOYMENT.md` for detailed VPS deployment instructions for eliteaiappstore.com.