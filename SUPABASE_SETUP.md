# Supabase Setup Guide for Contact Form

This guide will walk you through setting up Supabase to store contact form submissions for your Brand Authority Builders website.

## Prerequisites

- A Supabase account (sign up at https://supabase.com if you don't have one)
- Node.js and npm installed
- The `@supabase/supabase-js` package (already installed)

## Step 1: Create a Supabase Project

1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Click "New Project"
3. Fill in the project details:
   - **Name**: Brand Authority Builders Contact
   - **Database Password**: Choose a strong password (save this somewhere safe)
   - **Region**: Choose the region closest to your users
   - **Pricing Plan**: Free tier is sufficient to start
4. Click "Create new project"
5. Wait 1-2 minutes for your project to be provisioned

## Step 2: Create the Database Table

1. In your Supabase project dashboard, go to the **SQL Editor** (left sidebar)
2. Click "New Query"
3. Copy and paste the following SQL:

```sql
-- Create the contact_submissions table
CREATE TABLE contact_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  website TEXT,
  company TEXT,
  message TEXT NOT NULL,
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create an index on submitted_at for faster queries
CREATE INDEX idx_contact_submissions_submitted_at ON contact_submissions(submitted_at DESC);

-- Create an index on email for searching
CREATE INDEX idx_contact_submissions_email ON contact_submissions(email);

-- Enable Row Level Security (RLS)
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows anyone to insert (for the contact form)
CREATE POLICY "Allow public insert" ON contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Create a policy that only allows authenticated users to read (for admin access)
CREATE POLICY "Allow authenticated read" ON contact_submissions
  FOR SELECT
  TO authenticated
  USING (true);
```

4. Click "Run" to execute the query
5. You should see a success message

## Step 3: Get Your API Credentials

1. In your Supabase project dashboard, go to **Settings** (gear icon in left sidebar)
2. Click on **API** in the settings menu
3. You'll see two important values:
   - **Project URL**: This is your `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public**: This is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Step 4: Configure Environment Variables

1. In your project root, create a `.env.local` file (if it doesn't exist)
2. Copy the contents from `.env.local.example`
3. Replace the placeholder values with your actual Supabase credentials:

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

> **Important**: Never commit `.env.local` to version control. It should already be in your `.gitignore` file.

## Step 5: Test the Contact Form

1. Start your development server:
```bash
npm run dev
```

2. Navigate to `http://localhost:3000/contact`
3. Fill out the contact form and submit it
4. Check if you see a success message

## Step 6: Verify Data in Supabase

1. Go back to your Supabase project dashboard
2. Click on **Table Editor** in the left sidebar
3. Select the `contact_submissions` table
4. You should see the test submission you just made!

## Step 7: Viewing Submissions

To view contact form submissions, you can:

1. **Via Supabase Dashboard**: Go to Table Editor > contact_submissions
2. **Build an Admin Panel**: Create an admin page in your Next.js app (requires authentication)
3. **Export Data**: Use the Supabase dashboard to export submissions as CSV

### Example: Query Recent Submissions

In the SQL Editor, you can run queries like:

```sql
-- Get all submissions from the last 7 days
SELECT * FROM contact_submissions
WHERE submitted_at > NOW() - INTERVAL '7 days'
ORDER BY submitted_at DESC;

-- Get submissions by email
SELECT * FROM contact_submissions
WHERE email = 'customer@example.com'
ORDER BY submitted_at DESC;

-- Count submissions per day
SELECT 
  DATE(submitted_at) as submission_date,
  COUNT(*) as count
FROM contact_submissions
GROUP BY DATE(submitted_at)
ORDER BY submission_date DESC;
```

## Production Deployment

When deploying to production (Vercel, Netlify, etc.):

1. Add the same environment variables to your hosting platform:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### For Vercel:
```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
```

Or add them via the Vercel dashboard:
- Go to your project settings
- Navigate to "Environment Variables"
- Add both variables

### For Netlify:
- Go to Site settings > Build & deploy > Environment
- Add both variables

## Security Considerations

1. **Row Level Security (RLS)**: Already enabled with policies
   - Anonymous users can only INSERT (submit forms)
   - Only authenticated users can READ submissions
   
2. **Rate Limiting**: Consider adding rate limiting to prevent spam:
   - Use Vercel Edge Config
   - Or implement IP-based rate limiting
   - Or use a service like Upstash Rate Limiting

3. **Data Validation**: Server-side validation is already implemented in `/pages/api/contact.js`

4. **Spam Protection**: Consider adding:
   - reCAPTCHA v3
   - Honeypot fields
   - Turnstile (Cloudflare)

## Email Notifications (Optional)

To get notified when someone submits the contact form:

### Option 1: Supabase Database Webhooks
1. Go to Database > Webhooks in Supabase
2. Create a webhook that triggers on INSERT to `contact_submissions`
3. Point it to a service like Zapier or Make.com to send emails

### Option 2: Add Email Service to API Route
Modify `/pages/api/contact.js` to send emails using:
- SendGrid
- Resend
- Nodemailer with SMTP

Example with Resend:
```javascript
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

// After successful database insert:
await resend.emails.send({
  from: 'notifications@yourdomain.com',
  to: 'contact@brandauthoritybuilders.com',
  subject: 'New Contact Form Submission',
  html: `<p>New submission from ${name} (${email})</p>`
})
```

## Troubleshooting

### Error: "Failed to save your message"
- Check that your environment variables are set correctly
- Verify your Supabase project is active
- Check the browser console for detailed error messages

### Error: "Missing required fields"
- Ensure name, email, and message fields are filled
- Check for JavaScript errors in the browser console

### Submissions not appearing in Supabase
- Verify RLS policies are correctly set
- Check the Supabase logs (Logs section in dashboard)
- Ensure the anon key has INSERT permissions

## Database Schema Reference

```typescript
interface ContactSubmission {
  id: string              // UUID (auto-generated)
  name: string            // Required
  email: string           // Required
  website: string | null  // Optional
  company: string | null  // Optional
  message: string         // Required
  submitted_at: string    // ISO timestamp (auto-generated)
  created_at: string      // ISO timestamp (auto-generated)
}
```

## Backup and Maintenance

- **Automatic Backups**: Supabase automatically backs up your database daily (on paid plans)
- **Manual Backup**: You can export your data from the Table Editor
- **Monitoring**: Check the Supabase dashboard regularly for usage statistics

## Support

- **Supabase Documentation**: https://supabase.com/docs
- **Supabase Discord**: https://discord.supabase.com
- **GitHub Issues**: https://github.com/supabase/supabase/issues

---

Last updated: January 2026
