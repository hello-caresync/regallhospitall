import type { SupabaseClient, User } from '@supabase/supabase-js';

import { resolvePermissionsForRole } from '../rbac/permissions';
import type { NexoraAppRole, NexoraSession, UserProfileRow } from '../types/nexora-session';

const PROFILES_TABLE = 'profiles';

export async function fetchUserProfile(
  supabase: SupabaseClient,
  userId: string,
): Promise<UserProfileRow | null> {
  const { data, error } = await supabase
    .from(PROFILES_TABLE)
    .select('id, email, display_name, role, permissions, tenant_id, avatar_url')
    .eq('id', userId)
    .maybeSingle();

  if (error || !data) return null;

  return data as UserProfileRow;
}

export function buildNexoraSession(user: User, profile: UserProfileRow | null): NexoraSession {
  const now = new Date().toISOString();
  const role = (profile?.role ?? inferRoleFromMetadata(user)) as NexoraAppRole;
  const email = profile?.email ?? user.email ?? '';

  return {
    userId: user.id,
    email: email.toLowerCase(),
    role,
    permissions: resolvePermissionsForRole(role, profile?.permissions),
    displayName: profile?.display_name ?? email.split('@')[0] ?? 'Nexora User',
    tenantId: profile?.tenant_id ?? 'tenant-nexora-001',
    issuedAtUtc: now,
    lastActivityAtUtc: now,
    mfaPending: false,
  };
}

function inferRoleFromMetadata(user: User): NexoraAppRole {
  const metaRole = user.app_metadata?.role ?? user.user_metadata?.role;
  const valid: NexoraAppRole[] = ['hospital', 'doctor', 'patient', 'vendor', 'manager'];
  if (typeof metaRole === 'string' && valid.includes(metaRole as NexoraAppRole)) {
    return metaRole as NexoraAppRole;
  }
  return 'hospital';
}

/** Server-side session validation using getUser() — never trust getSession() alone on server */
export async function validateServerSession(
  supabase: SupabaseClient,
): Promise<{ session: NexoraSession | null; error?: string }> {
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) {
    return { session: null, error: error?.message ?? 'Unauthenticated' };
  }

  const profile = await fetchUserProfile(supabase, data.user.id);
  return { session: buildNexoraSession(data.user, profile) };
}
