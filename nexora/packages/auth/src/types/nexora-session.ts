import type { NexoraAppId } from '@nexora/types';

/** Canonical Nexora application role — mirrors public.profiles.role enum */
export type NexoraAppRole = NexoraAppId;

/** Granular application access string (e.g. read:emr, write:prescriptions) */
export type NexoraPermission = string;

/**
 * Validated Nexora session profile — never expose service-role tokens in this shape.
 * Safe to pass to client context after HttpOnly cookie auth is established.
 */
export interface NexoraSession {
  userId: string;
  email: string;
  role: NexoraAppRole;
  permissions: NexoraPermission[];
  displayName?: string;
  tenantId?: string;
  issuedAtUtc: string;
  lastActivityAtUtc: string;
  mfaPending?: boolean;
}

/** Raw row from public.profiles — server-side only */
export interface UserProfileRow {
  id: string;
  email: string;
  display_name: string | null;
  role: NexoraAppRole;
  permissions: string[];
  tenant_id: string;
  avatar_url: string | null;
}

export type AuthSignInResult =
  | {
      ok: true;
      session: NexoraSession;
      redirectUrl: string;
    }
  | {
      ok: false;
      error: string;
      code?: string;
    };

export type AuthCallbackResult =
  | { ok: true; session: NexoraSession; redirectUrl: string }
  | { ok: false; error: string; code?: string };

/** Type guard — validates unknown JSON/session payloads without leaking extra fields */
export function validateNexoraSession(payload: unknown): NexoraSession | null {
  if (!payload || typeof payload !== 'object') return null;

  const p = payload as Record<string, unknown>;
  const roles: NexoraAppRole[] = ['hospital', 'doctor', 'patient', 'vendor', 'manager'];

  if (typeof p.userId !== 'string' || typeof p.email !== 'string') return null;
  if (typeof p.role !== 'string' || !roles.includes(p.role as NexoraAppRole)) return null;
  if (!Array.isArray(p.permissions) || !p.permissions.every((x) => typeof x === 'string')) {
    return null;
  }
  if (typeof p.issuedAtUtc !== 'string' || typeof p.lastActivityAtUtc !== 'string') return null;

  return {
    userId: p.userId,
    email: p.email,
    role: p.role as NexoraAppRole,
    permissions: p.permissions as string[],
    displayName: typeof p.displayName === 'string' ? p.displayName : undefined,
    tenantId: typeof p.tenantId === 'string' ? p.tenantId : undefined,
    issuedAtUtc: p.issuedAtUtc,
    lastActivityAtUtc: p.lastActivityAtUtc,
    mfaPending: typeof p.mfaPending === 'boolean' ? p.mfaPending : undefined,
  };
}

export function hasPermission(session: NexoraSession, permission: NexoraPermission): boolean {
  return session.permissions.includes(permission);
}
