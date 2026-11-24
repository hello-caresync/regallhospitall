-- Nexora Phase 3 · Profiles & RBAC
-- 003_profiles_auth.sql

CREATE TYPE public.nexora_app_role AS ENUM (
  'hospital',
  'doctor',
  'patient',
  'vendor',
  'manager'
);

CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  display_name TEXT,
  role public.nexora_app_role NOT NULL DEFAULT 'hospital',
  permissions TEXT[] NOT NULL DEFAULT '{}',
  tenant_id TEXT NOT NULL DEFAULT 'tenant-nexora-001',
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT profiles_email_lowercase CHECK (email = LOWER(email))
);

CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles (role);
CREATE INDEX IF NOT EXISTS idx_profiles_tenant ON public.profiles (tenant_id);

COMMENT ON TABLE public.profiles IS 'Nexora RBAC profile extension — one row per auth.users identity';
COMMENT ON COLUMN public.profiles.permissions IS 'Granular application access strings (e.g. read:emr, write:prescriptions)';

-- Auto-provision profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user_profile()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, display_name, role)
  VALUES (
    NEW.id,
    LOWER(COALESCE(NEW.email, '')),
    COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(COALESCE(NEW.email, 'user'), '@', 1)),
    COALESCE(
      (NEW.raw_user_meta_data->>'role')::public.nexora_app_role,
      'hospital'::public.nexora_app_role
    )
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created_profile ON auth.users;
CREATE TRIGGER on_auth_user_created_profile
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user_profile();

-- updated_at touch
CREATE OR REPLACE FUNCTION public.touch_profiles_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS profiles_updated_at ON public.profiles;
CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.touch_profiles_updated_at();
