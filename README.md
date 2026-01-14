This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/pages/api-reference/create-next-app).

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

The contact form requires Supabase to store submissions. Follow these steps:

1. Create a `.env.local` file in the root directory
2. Add your Supabase credentials (see `ENV_SETUP.md` for details)
3. Follow the complete setup guide in `SUPABASE_SETUP.md`

### 3. Run the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.js`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.js`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) instead of React pages.

This project uses [`next/font`](https://nextjs.org/docs/pages/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Features

- 🎨 Modern, responsive design with Tailwind CSS
- 📝 Contact form with Supabase database integration
- 🔒 Server-side validation and error handling
- 📱 Mobile-friendly interface
- 🎯 SEO optimized pages

## Project Structure

```
├── components/          # React components
│   ├── layout/         # Header, Footer, Layout
│   ├── ui/             # shadcn/ui components
│   ├── hero/           # Hero sections
│   └── ...
├── pages/              # Next.js pages
│   ├── api/            # API routes (contact form endpoint)
│   ├── index.js        # Homepage
│   ├── about.js        # About page
│   ├── services.js     # Services page
│   ├── contact.js      # Contact page
│   └── ...
├── lib/                # Utility functions
│   └── supabase.js     # Supabase client
├── styles/             # Global styles
└── public/             # Static assets
```

## Contact Form Setup

The contact form (`/contact`) uses Supabase to store submissions. To set it up:

1. **Read the setup guide**: `SUPABASE_SETUP.md` (complete step-by-step instructions)
2. **Configure environment**: `ENV_SETUP.md` (environment variables)
3. **Test locally**: Submit a test form after setup
4. **Deploy to production**: Add environment variables to your hosting platform

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn-pages-router) - an interactive Next.js tutorial.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/pages/building-your-application/deploying) for more details.
