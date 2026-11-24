import type { SupabaseClient } from '@supabase/supabase-js';

import { buildNexoraSession, fetchUserProfile } from '../profile/fetch-profile';
import { resolvePostLoginDestination, sanitizeRedirectUrl } from '../rbac/role-router';
import type { AuthSignInResult } from '../types/nexora-session';

export type SignInCredentials = {
  email: string;
  password: string;
  /** Optional safe redirect override (must pass origin allowlist) */
  redirectTo?: string | null;
};

/**
 * Credential sign-in — authenticates via Supabase, fetches profiles.role, routes by RBAC.
 * Session tokens remain in HttpOnly cookies via @supabase/ssr; never returned in JSON body.
 */
export async function signInWithCredentials(
  supabase: SupabaseClient,
  credentials: SignInCredentials,
): Promise<AuthSignInResult> {
  const email = credentials.email.trim().toLowerCase();

  if (!email || !credentials.password) {
    return { ok: false, error: 'Email and password are required.', code: 'AUTH_MISSING_FIELDS' };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password: credentials.password,
  });

  if (error || !data.user) {
    return {
      ok: false,
      error: 'Invalid email or password.',
      code: 'AUTH_INVALID_CREDENTIALS',
    };
  }

  const profile = await fetchUserProfile(supabase, data.user.id);
  const session = buildNexoraSession(data.user, profile);
  const redirectUrl = sanitizeRedirectUrl(
    credentials.redirectTo ?? null,
    session.role,
  );

  return { ok: true, session, redirectUrl };
}

/** Role switcher — given an authenticated user id, resolve cross-app destination */
export async function resolveRoleSwitchDestination(
  supabase: SupabaseClient,
  userId: string,
): Promise<{ redirectUrl: string } | { error: string }> {
  const profile = await fetchUserProfile(supabase, userId);
  if (!profile) {
    return { error: 'Profile not found' };
  }
  return { redirectUrl: resolvePostLoginDestination(profile.role) };
}
