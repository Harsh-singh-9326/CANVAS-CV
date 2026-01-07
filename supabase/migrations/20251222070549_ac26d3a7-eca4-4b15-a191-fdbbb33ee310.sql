-- Drop the existing overly permissive policy
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON public.profiles;

-- Create a new policy that only exposes profiles with published portfolios or to the user themselves
CREATE POLICY "Profiles visible with published portfolios" ON public.profiles
  FOR SELECT USING (
    auth.uid() = id OR
    EXISTS (
      SELECT 1 FROM public.portfolios
      WHERE portfolios.user_id = profiles.id
      AND portfolios.is_published = true
    )
  );