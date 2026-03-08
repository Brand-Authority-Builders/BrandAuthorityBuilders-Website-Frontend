# Brand Authority Builders — Frontend

Next.js frontend for the Brand Authority Builders platform. Handles authentication, the marketing site, and the user dashboard (enrichment history, profiles, and bulk run tracking).

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js (Pages Router) |
| Styling | Tailwind CSS + shadcn/ui |
| Auth | JWT via `lib/auth.js` (localStorage) |
| API Client | `lib/api.js` — calls `bab-extension-backend` |

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Create a `.env.local` file:

```env
# Required for the contact form (Supabase)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
├── components/
│   ├── dashboard/
│   │   ├── BulkRunsSection.jsx   # Bulk runs list + detail views
│   │   ├── OverviewSection.jsx
│   │   ├── ProfilesSection.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Charts.jsx
│   │   ├── StatusBadge.jsx
│   │   └── utils.js
│   ├── layout/                   # Header, Footer, Layout
│   └── ui/                       # shadcn/ui components
├── pages/
│   ├── dashboard/
│   │   └── [[...slug]].js        # Dashboard catch-all route (see routing below)
│   ├── login.js
│   ├── signup.js
│   ├── index.js
│   └── ...
├── lib/
│   ├── api.js                    # API client (calls bab-extension-backend)
│   └── auth.js                   # Token/user helpers (localStorage)
└── public/
```

## Dashboard Routing

The dashboard uses a Next.js optional catch-all route (`pages/dashboard/[[...slug]].js`) to provide clean URL-based navigation:

| URL | View |
|-----|------|
| `/dashboard` | Overview |
| `/dashboard/profiles` | Profiles (enrichment history) |
| `/dashboard/bulk-runs` | Bulk Runs list |
| `/dashboard/bulk-runs/:run_id` | Specific bulk run detail |

### Extension → Dashboard handoff

When the Chrome extension triggers a bulk export, it:
1. Fires `POST /api/bulk/scrape-profiles` in the background (no await)
2. Opens `/dashboard/bulk-runs?token=<jwt>` in a new tab

The dashboard reads the `?token=` param on load, stores it in localStorage, strips it from the URL, and navigates directly to the Bulk Runs section.

## API Client

`lib/api.js` connects to `https://prod.backend.brandauthoritybuilders.com`:

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/login` | Login |
| `POST` | `/api/auth/signup` | Sign up |
| `GET` | `/api/auth/verify` | Verify token |
| `POST` | `/api/auth/logout` | Logout |
| `GET` | `/api/enrichment/credits` | Fetch credit balance |
| `GET` | `/api/enrichment/history` | Enrichment history |
| `GET` | `/api/bulk/runs` | List bulk runs for current user |
| `GET` | `/api/bulk/runs/:run_id` | Profiles in a specific bulk run |

## Deployment

Deploy to Vercel (recommended) or any Node.js host:

```bash
npm run build
npm start
```

Add environment variables to your hosting platform for production.
