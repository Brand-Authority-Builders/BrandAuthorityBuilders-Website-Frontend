-- FIX FOR RLS POLICY ERROR
-- Run this in Supabase SQL Editor if you're getting RLS policy violations

-- Step 1: Check if table exists and view current policies
SELECT tablename, policyname, roles, cmd, qual, with_check
FROM pg_policies 
WHERE tablename = 'contact_submissions';

-- Step 2: Disable RLS temporarily
ALTER TABLE contact_submissions DISABLE ROW LEVEL SECURITY;

-- Step 3: Drop ALL existing policies
DO $$ 
DECLARE
    r RECORD;
BEGIN
    FOR r IN (SELECT policyname FROM pg_policies WHERE tablename = 'contact_submissions') LOOP
        EXECUTE 'DROP POLICY IF EXISTS ' || quote_ident(r.policyname) || ' ON contact_submissions';
    END LOOP;
END $$;

-- Step 4: Re-enable RLS
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Step 5: Create new permissive policy for INSERT (anyone can insert)
CREATE POLICY "allow_all_insert" ON contact_submissions
  AS PERMISSIVE
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Step 6: Create policy for authenticated users to SELECT
CREATE POLICY "allow_authenticated_select" ON contact_submissions
  AS PERMISSIVE
  FOR SELECT
  TO authenticated
  USING (true);

-- Step 7: Verify the policies were created
SELECT tablename, policyname, roles, cmd, permissive, qual, with_check
FROM pg_policies 
WHERE tablename = 'contact_submissions';

-- You should see:
-- 1. allow_all_insert | {public} | INSERT | true | | true
-- 2. allow_authenticated_select | {authenticated} | SELECT | true | true |
