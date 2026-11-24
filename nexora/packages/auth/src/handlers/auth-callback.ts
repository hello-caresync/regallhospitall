import type { SupabaseClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

import { buildNexoraSession, fetchUserProfile } from '../profile/fetch-profile';
import { sanitizeRedirectUrl } from '../rbac/role-router';
import type { AuthCallbackResult } from '../types/nexora-session';

export type AuthCallbackOptions = {
  /** Fallback when `next` query param is absent or unsafe */
  defaultRedirect?: string;
};

/**
 * OAuth / magic-link callback handler — exchange code, load profile, return safe redirect.
 * Use from app/api/auth/callback/route.ts — cookies set via Supabase SSR client only.
 */
export async function handleAuthCallback(
  supabase: SupabaseClient,
  requestUrl: URL,
  options: AuthCallbackOptions = {},
): Promise<AuthCallbackResult & { response?: NextResponse }> {
  const code = requestUrl.searchParams.get('code');
  const nextParam = requestUrl.searchParams.get('next');

  if (!code) {
    return { ok: false, error: 'Missing authorization code', code: 'AUTH_NO_CODE' };
  }

  const { data, error } = await supabase.auth.exchangeCodeForSession(code);

  if (error || !data.user) {
    return {
      ok: false,
      error: error?.message ?? 'Code exchange failed',
      code: 'AUTH_EXCHANGE_FAILED',
    };
  }

  const profile = await fetchUserProfile(supabase, data.user.id);
  const session = buildNexoraSession(data.user, profile);
  const redirectUrl = sanitizeRedirectUrl(
    nextParam ?? options.defaultRedirect ?? null,
    session.role,
  );

  return { ok: true, session, redirectUrl };
}

/** Wrap callback result as NextResponse redirect — no session data in URL (anti-leak) */
export function authCallbackToResponse(
  result: AuthCallbackResult,
  requestOrigin: string,
  loginErrorPath = '/login',
): NextResponse {
  if (!result.ok) {
    const url = new URL(loginErrorPath, requestOrigin);
    url.searchParams.set('error', result.code ?? 'auth_failed');
    return NextResponse.redirect(url.toString());
  }

  return NextResponse.redirect(result.redirectUrl);
}
