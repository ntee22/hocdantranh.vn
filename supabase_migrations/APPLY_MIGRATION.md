# How to Apply This Migration

## Issue
Activity logs are showing teacher IDs (like "ID: 99a2c250") instead of teacher names.

## Solution
Run the SQL migration to allow users to view teacher profiles.

## Steps

1. **Open Supabase Dashboard**
   - Go to your Supabase project: https://app.supabase.com
   - Select your project

2. **Open SQL Editor**
   - Click on "SQL Editor" in the left sidebar
   - Click "New Query"

3. **Run Migration**
   - Copy the entire contents of `allow_view_teacher_profiles.sql`
   - Paste it into the SQL editor
   - Click "Run" or press Ctrl+Enter (Cmd+Enter on Mac)

4. **Verify**
   - You should see "Success. No rows returned"
   - Refresh your application
   - Open activity history - teacher names should now appear

## What This Does

This migration adds a new RLS policy that allows authenticated users to view all profiles in the system. This is necessary for:

- Displaying teacher names in activity logs
- Showing teacher names in filters and dropdowns  
- Allowing superadmins to see all teacher information

The policy is safe because:
- Only authenticated users can access it
- It only exposes basic public information (name, email, branch)
- Existing security policies remain in place

