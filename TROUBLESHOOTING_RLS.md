# Troubleshooting RLS Policy Error

## Error Message
```
new row violates row-level security policy for table "contact_submissions"
```

This error means the Row Level Security (RLS) policy is blocking inserts. Here's how to fix it:

---

## 🔧 Quick Fix (Choose One)

### **Option 1: Run the Fix Script (RECOMMENDED)**

1. Go to Supabase Dashboard → **SQL Editor**
2. Open the file `fix-rls-policy.sql` from your project
3. Copy ALL the contents
4. Paste into Supabase SQL Editor
5. Click **Run** ▶️
6. Check the output - you should see the policies listed at the end
7. Try submitting your form again

---

### **Option 2: Manual Fix via Supabase UI**

1. Go to **Authentication** → **Policies** in Supabase
2. Select `contact_submissions` table
3. **Delete ALL existing policies** (click trash icon on each)
4. Click **"New Policy"**
5. Click **"Get started quickly"** → **"Enable insert access"**
6. Check the box next to **"Enable insert for users based on user_id"** → Click **Review**
7. **WAIT!** Before saving, click **"Back"**
8. Instead, click **"Create policy"** manually:
   - Policy name: `allow_public_insert`
   - Policy command: `INSERT`
   - Target roles: Select **"public"**
   - WITH CHECK expression: Enter `true`
9. Click **Review** → **Save policy**

---

### **Option 3: Simplest SQL Fix (Copy-Paste This)**

Go to Supabase → **SQL Editor** and run:

```sql
-- Remove all existing policies
DROP POLICY IF EXISTS "Allow public insert" ON contact_submissions;
DROP POLICY IF EXISTS "Allow authenticated read" ON contact_submissions;
DROP POLICY IF EXISTS "Enable insert for anon" ON contact_submissions;
DROP POLICY IF EXISTS "Enable read for authenticated" ON contact_submissions;
DROP POLICY IF EXISTS "allow_all_insert" ON contact_submissions;
DROP POLICY IF EXISTS "allow_authenticated_select" ON contact_submissions;

-- Disable and re-enable RLS (fresh start)
ALTER TABLE contact_submissions DISABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Create the insert policy (PERMISSIVE)
CREATE POLICY "allow_all_insert" 
ON contact_submissions
AS PERMISSIVE
FOR INSERT 
TO public
WITH CHECK (true);

-- Create the select policy for authenticated users
CREATE POLICY "allow_authenticated_select" 
ON contact_submissions
AS PERMISSIVE
FOR SELECT 
TO authenticated
USING (true);
```

After running this, try your form again!

---

## 🔍 Verify Your Setup

### 1. Check Environment Variables

Make sure your `.env.local` has the correct values:

```bash
# Check if this file exists
cat .env.local
```

Should show:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
```

**Important**: 
- URL should start with `https://`
- Anon key should start with `eyJ`
- No quotes around the values
- No extra spaces

### 2. Verify Supabase Connection

Check your browser console (F12 → Console tab) when you submit the form. Look for any errors.

### 3. Check Supabase API Settings

1. Go to Supabase → **Settings** → **API**
2. Make sure:
   - **Project URL** matches your `.env.local`
   - **anon/public** key matches your `.env.local` (NOT the service_role key!)
3. Check if **"Disable RLS for all tables"** is OFF (it should be)

---

## 🧪 Test the Policy Directly

Run this in Supabase SQL Editor to test if the policy works:

```sql
-- This simulates what your API is doing
SET ROLE anon;
SET request.jwt.claims TO '{"role":"anon"}';

INSERT INTO contact_submissions (name, email, message)
VALUES ('Test User', 'test@example.com', 'Test message');

-- If this works, your policy is correct!
-- If it fails, the policy needs to be fixed.

-- Reset your role
RESET ROLE;
```

---

## 🐛 Still Not Working? Check These Common Issues

### Issue 1: Wrong API Key
- Make sure you're using the **anon key** (starts with `eyJ`)
- NOT the **service_role key** (that's for backend only)
- NOT the **JWT secret**

### Issue 2: Environment Variables Not Loading
```bash
# Restart your dev server
# Kill the server (Ctrl+C) and run:
npm run dev
```

### Issue 3: Browser Cache
- Hard refresh the page (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows)
- Or open in incognito/private window

### Issue 4: Table Schema Issues
Run this to check if the table exists:
```sql
SELECT * FROM contact_submissions LIMIT 1;
```

If you get an error, recreate the table using `supabase-schema.sql`.

---

## 🔒 Understanding the Fix

The key changes:

1. **`AS PERMISSIVE`** - Makes the policy additive (recommended)
2. **`TO public`** - Applies to all roles (both anon and authenticated)
3. **`WITH CHECK (true)`** - Always allows the operation
4. **Fresh start** - Disabling/enabling RLS clears any conflicts

The old policy used `TO anon` which is more restrictive and sometimes doesn't work correctly with the Supabase client library.

---

## 📋 Verification Checklist

After applying the fix, verify:

- [ ] Ran the SQL fix script in Supabase
- [ ] See two policies in Supabase → Authentication → Policies
- [ ] `.env.local` has correct credentials
- [ ] Dev server restarted after `.env.local` changes
- [ ] Browser refreshed (hard refresh)
- [ ] Test form submission works
- [ ] Success message appears
- [ ] Data visible in Supabase Table Editor

---

## 🆘 Last Resort: Disable RLS (TEMPORARY - LOCAL TESTING ONLY)

**⚠️ WARNING**: This removes all security. Use ONLY for local testing to verify everything else works.

```sql
ALTER TABLE contact_submissions DISABLE ROW LEVEL SECURITY;
```

If this makes it work, you know the issue is definitely the policy. Then re-enable RLS and apply the fix:

```sql
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
-- Then run the fix from Option 3 above
```

---

## 📞 Need More Help?

If you're still stuck:

1. Check Supabase logs: Dashboard → **Logs** → **API**
2. Check your browser console for detailed errors
3. Verify the API endpoint is working: `http://localhost:3000/api/contact` (should return "Method not allowed" on GET)
4. Join Supabase Discord: https://discord.supabase.com

---

## ✅ Expected Working State

After the fix:

```
User fills form → Submits → API validates → Supabase INSERT → Success! ✅
```

**Policies**:
- `allow_all_insert`: Allows anyone to insert (for form submissions)
- `allow_authenticated_select`: Only authenticated users can read (for admin access)

Your form should now work perfectly! 🎉
