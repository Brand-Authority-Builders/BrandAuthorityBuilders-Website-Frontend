-- Contact Form Database Schema for Supabase
-- Run this SQL in your Supabase SQL Editor to set up the contact_submissions table

-- Create the contact_submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  website TEXT,
  company TEXT,
  message TEXT NOT NULL,
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create an index on submitted_at for faster queries (DESC for most recent first)
CREATE INDEX IF NOT EXISTS idx_contact_submissions_submitted_at 
ON contact_submissions(submitted_at DESC);

-- Create an index on email for searching by email
CREATE INDEX IF NOT EXISTS idx_contact_submissions_email 
ON contact_submissions(email);

-- Enable Row Level Security (RLS)
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (for re-running this script)
DROP POLICY IF EXISTS "Allow public insert" ON contact_submissions;
DROP POLICY IF EXISTS "Allow authenticated read" ON contact_submissions;
DROP POLICY IF EXISTS "Enable insert for anon" ON contact_submissions;
DROP POLICY IF EXISTS "Enable read for authenticated" ON contact_submissions;

-- Create a policy that allows anyone to insert (for the contact form)
-- This allows the public (anon) users to submit contact forms
CREATE POLICY "Enable insert for anon" ON contact_submissions
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Create a policy that only allows authenticated users to read (for admin access)
-- You'll need to authenticate to view submissions in the dashboard or via API
CREATE POLICY "Enable read for authenticated" ON contact_submissions
  FOR SELECT
  TO authenticated
  USING (true);

-- Optional: Add a comment to the table
COMMENT ON TABLE contact_submissions IS 'Stores contact form submissions from the website';

-- Optional: Add comments to columns
COMMENT ON COLUMN contact_submissions.id IS 'Unique identifier for each submission';
COMMENT ON COLUMN contact_submissions.name IS 'Name of the person submitting the form';
COMMENT ON COLUMN contact_submissions.email IS 'Email address of the person submitting the form';
COMMENT ON COLUMN contact_submissions.website IS 'Optional website URL provided by the submitter';
COMMENT ON COLUMN contact_submissions.company IS 'Optional company name provided by the submitter';
COMMENT ON COLUMN contact_submissions.message IS 'The message/inquiry from the submitter';
COMMENT ON COLUMN contact_submissions.submitted_at IS 'Timestamp when the form was submitted';
COMMENT ON COLUMN contact_submissions.created_at IS 'Timestamp when the record was created in the database';
