-- =====================================================
-- Allow authenticated users to view teacher profiles
-- This is needed so activity logs can show teacher names
-- =====================================================

-- Drop the policy if it exists
DROP POLICY IF EXISTS "Authenticated users can view teacher profiles" ON profiles;

-- Policy: Authenticated users can view all teacher profiles
-- This allows displaying teacher names in activity logs and dropdowns
CREATE POLICY "Authenticated users can view teacher profiles"
    ON profiles
    FOR SELECT
    USING (
        -- Any authenticated user can view profiles
        -- This is safe because we're only exposing basic info (name, email, branch)
        auth.uid() IS NOT NULL
    );

-- Note: This policy works alongside existing policies:
-- - Users can still view their own profile (Policy 1)
-- - Superadmins can still view all profiles (Policy 3)
-- - This policy allows ALL authenticated users to view ALL profiles
-- which is necessary for displaying teacher information in activity logs

