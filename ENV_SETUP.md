# Environment Variables Setup

This project requires environment variables to connect to Supabase for storing contact form submissions.

## Required Environment Variables

Create a `.env.local` file in the root of your project with the following variables:

```bash
# Supabase Configuration
# Get these values from your Supabase project dashboard (https://app.supabase.com)

# Your Supabase project URL
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url_here

# Your Supabase anon/public key
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

## How to Get These Values

1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Open your project (or create a new one if you haven't)
3. Go to **Settings** (gear icon) → **API**
4. Copy the following:
   - **Project URL** → use as `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → use as `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Important Notes

- The `.env.local` file should **NOT** be committed to version control
- This file is already listed in `.gitignore`
- For production deployment, add these variables to your hosting platform's environment variables settings

## Next Steps

After setting up your environment variables, follow the `SUPABASE_SETUP.md` guide to:
1. Create the database table
2. Configure security policies
3. Test the contact form
