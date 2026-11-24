-- RLS · profiles table — verified session holders only

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Users may read their own profile (server uses auth.uid())
CREATE POLICY profiles_select_own ON public.profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Users may update limited fields on their own row (not role escalation)
CREATE POLICY profiles_update_own ON public.profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (
    auth.uid() = id
    AND role = (SELECT p.role FROM public.profiles p WHERE p.id = auth.uid())
  );

-- Service role / migrations bypass RLS; no public anon SELECT
