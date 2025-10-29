# Elite AI App Store

A modern, production-ready AI Tools Directory web application built with Next.js, TypeScript, Supabase, and Tailwind CSS.

**Live at:** [eliteaiappstore.com](https://eliteaiappstore.com)

## Features

- 🔍 **Global Search** - Search tools by name, category, or tag
- 📂 **Category Browsing** - Browse tools by category
- ⭐ **Featured Tools** - Discover featured AI tools
- 📊 **Admin Dashboard** - Manage tools, approve submissions, import CSV
- 👤 **User Authentication** - Sign up/login with email or Google
- ❤️ **Favorites** - Save your favorite tools
- 📱 **Responsive Design** - Works on all devices
- 🎨 **Modern UI** - Beautiful dark theme with blue/purple gradients

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS
- **Supabase** - Database and authentication
- **Framer Motion** - Smooth animations
- **shadcn/ui** - Modern UI components

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Supabase account and project
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/aaomp1000/elite-ai-app-store.git
cd elite-ai-app-store
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp env.example.txt .env.local
# Edit .env.local with your Supabase credentials
```

4. Set up the database:
   - Go to your Supabase dashboard
   - Navigate to SQL Editor
   - Run the SQL from `database/schema.sql`

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
.
├── src/
│   ├── app/              # Next.js app router pages
│   ├── components/       # React components
│   ├── lib/              # Utility functions
│   ├── types/            # TypeScript types
│   └── hooks/            # Custom React hooks
├── public/               # Static assets
├── database/             # Database schema
└── package.json          # Dependencies

```

## Environment Variables

See `env.example.txt` for required environment variables.

## Database Schema

The database schema includes:
- `users` - User accounts
- `tools` - AI tools directory
- `favorites` - User favorites
- `categories` - Tool categories
- `tags` - Tool tags

## Deployment

See `DEPLOYMENT.md` for VPS deployment instructions.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License
