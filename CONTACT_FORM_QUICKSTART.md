# Contact Form Quick Start Guide

Get your contact form up and running in 5 minutes!

## ⚡ Quick Setup (5 minutes)

### Step 1: Create Supabase Project (2 min)
1. Go to [supabase.com](https://supabase.com) and sign in/up
2. Click "New Project"
3. Name it (e.g., "Brand Authority Builders")
4. Set a database password
5. Choose your region
6. Click "Create new project"

### Step 2: Run SQL Schema (1 min)
1. In Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click "New Query"
3. Copy & paste all contents from `supabase-schema.sql` file
4. Click "Run" ▶️
5. You should see ✅ Success!

### Step 3: Get API Keys (30 sec)
1. In Supabase, go to **Settings** ⚙️ → **API**
2. Copy two values:
   - **Project URL**
   - **anon public key**

### Step 4: Add Environment Variables (1 min)
1. Create `.env.local` in your project root:
```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
```
2. Replace with your actual values from Step 3

### Step 5: Test It! (30 sec)
1. Start your dev server: `npm run dev`
2. Go to `http://localhost:3000/contact`
3. Fill out and submit the form
4. Check Supabase dashboard → **Table Editor** → `contact_submissions`
5. You should see your test submission! 🎉

---

## 📦 What Was Installed

```bash
@supabase/supabase-js  # Supabase JavaScript client
```

## 📁 Files Created/Modified

```
✅ lib/supabase.js              # Supabase client configuration
✅ pages/api/contact.js         # API endpoint for form submission
✅ pages/contact.js             # Contact form with state management
✅ supabase-schema.sql          # Database schema
✅ SUPABASE_SETUP.md            # Detailed setup guide
✅ ENV_SETUP.md                 # Environment variables guide
```

## 🧪 Testing Checklist

- [ ] Environment variables are set in `.env.local`
- [ ] Database table exists in Supabase
- [ ] Dev server is running (`npm run dev`)
- [ ] Can access contact page at `/contact`
- [ ] Form submits successfully
- [ ] Success message appears after submission
- [ ] Submission appears in Supabase Table Editor

## 🚀 Production Deployment

### For Vercel:
```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
```

Or add via Vercel dashboard → Project Settings → Environment Variables

### For Netlify:
Site settings → Environment variables → Add both variables

### For Other Platforms:
Add both environment variables to your platform's env configuration

## 🎯 View Submissions

### Option 1: Supabase Dashboard (Easiest)
- Go to **Table Editor** → `contact_submissions`
- View, search, filter, and export submissions

### Option 2: SQL Queries
In Supabase SQL Editor:
```sql
-- Get last 10 submissions
SELECT * FROM contact_submissions 
ORDER BY submitted_at DESC 
LIMIT 10;

-- Search by email
SELECT * FROM contact_submissions 
WHERE email ILIKE '%@example.com%';

-- Count by day
SELECT DATE(submitted_at) as date, COUNT(*) 
FROM contact_submissions 
GROUP BY DATE(submitted_at);
```

## 🔒 Security Features

✅ Row Level Security (RLS) enabled  
✅ Anonymous users can only INSERT (submit forms)  
✅ Only authenticated users can READ submissions  
✅ Server-side validation  
✅ Email format validation  
✅ Required field checking  

## 📧 Optional: Email Notifications

Want to get notified on new submissions? See `SUPABASE_SETUP.md` for:
- Supabase Webhooks setup
- Email service integration (SendGrid, Resend)
- Zapier/Make.com automation

## ❓ Common Issues

**"Failed to save your message"**
- ✓ Check `.env.local` has correct values
- ✓ Restart dev server after adding env variables
- ✓ Verify Supabase project is active

**Environment variables not loading**
- ✓ File must be named `.env.local` (not `.env`)
- ✓ Must be in project root
- ✓ Restart Next.js dev server
- ✓ Check for typos in variable names

**Can't see submissions in Supabase**
- ✓ Check browser console for errors
- ✓ Verify SQL schema ran successfully
- ✓ Check Supabase Logs for errors

## 📚 Need More Details?

- **Full Setup Guide**: `SUPABASE_SETUP.md`
- **Environment Setup**: `ENV_SETUP.md`
- **Database Schema**: `supabase-schema.sql`
- **Supabase Docs**: [supabase.com/docs](https://supabase.com/docs)

---

**That's it!** Your contact form is now storing submissions in a production-ready database. 🚀
