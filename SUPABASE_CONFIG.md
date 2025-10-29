# Supabase Configuration for Elite AI App Store

## Authentication Settings

When deploying to `eliteaiappstore.com`, you need to configure Supabase authentication URLs:

### Steps:

1. Go to your Supabase project dashboard
2. Navigate to **Authentication** → **URL Configuration**

### Site URL:
```
https://eliteaiappstore.com
```

### Redirect URLs (add both):
```
https://eliteaiappstore.com/auth/callback
http://localhost:3000/auth/callback
```

The second URL is for local development.

### Provider Configuration (Google OAuth - Optional)

If you want Google login to work:

1. Go to **Authentication** → **Providers** → **Google**
2. Enable Google provider
3. Add your Google OAuth credentials:
   - Client ID
   - Client Secret
4. Add authorized redirect URI:
   ```
   https://eliteaiappstore.com/auth/callback
   ```

### Email Templates (Optional)

Customize email templates in **Authentication** → **Email Templates**:
- Confirm signup
- Reset password
- Change email address

Use `{{ .SiteURL }}` in templates to reference your domain.

## Database Settings

1. Enable Row Level Security (RLS) is already configured in `database/schema.sql`
2. Review and adjust RLS policies as needed for your use case
3. Consider enabling database backups in Supabase dashboard

## Storage (Optional)

If you plan to upload tool logos to Supabase Storage:

1. Go to **Storage** → **Create bucket**
2. Name: `tool-logos`
3. Make it public if you want logos accessible without authentication
4. Update your code to upload logos to this bucket instead of `/public/logos/`
