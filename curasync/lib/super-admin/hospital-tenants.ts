import type { SupabaseClient } from '@supabase/supabase-js';

import { REGAL_HOSPITAL_CODE } from '@/lib/regal/constants';
import { isBlockedSuperAdminTenantId } from '@/lib/super-admin/tenant-directory';
import { isUuidValue } from '@/lib/utils/formatters';

export type SuperAdminHospitalTenant = {
  /** Primary UUID from `public.hospitals.id` */
  id: string;
  /** Canonical tenant badge, e.g. HOSP-01 */
  hospital_code: string;
  name: string;
  city: string;
  status: string;
  facility_code?: string;
};

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' ? (value as Record<string, unknown>) : {};
}

export function normalizeHospitalTenantRow(row: Record<string, unknown>): SuperAdminHospitalTenant | null {
  const id = String(row.id ?? '').trim();
  if (!id) return null;

  const explicitCode = String(row.hospital_code ?? '').trim().toUpperCase();
  const hospital_code =
    explicitCode ||
    (!isUuidValue(id) ? id.toUpperCase() : '');

  if (!hospital_code) return null;

  return {
    id,
    hospital_code,
    name: String(row.name ?? row.hospital_name ?? 'Hospital').trim(),
    city: String(row.city ?? 'Bengaluru').trim(),
    status: String(row.status ?? 'Active').trim(),
    facility_code: row.facility_code ? String(row.facility_code).trim() : undefined,
  };
}

/**
 * Keep one card per `hospital_code`. Prefers non-blocked seed UUIDs and active rows.
 */
export function dedupeHospitalTenantsByCode(
  tenants: SuperAdminHospitalTenant[],
): SuperAdminHospitalTenant[] {
  const byCode = new Map<string, SuperAdminHospitalTenant>();

  for (const tenant of tenants) {
    const code = tenant.hospital_code.trim().toUpperCase();
    if (!code) continue;

    const existing = byCode.get(code);
    if (!existing) {
      byCode.set(code, tenant);
      continue;
    }

    const existingBlocked = isBlockedSuperAdminTenantId(existing.id);
    const candidateBlocked = isBlockedSuperAdminTenantId(tenant.id);

    if (existingBlocked && !candidateBlocked) {
      byCode.set(code, tenant);
      continue;
    }

    if (!existingBlocked && candidateBlocked) {
      continue;
    }

    // Prefer explicitly active status when both rows are production-safe.
    const existingActive = existing.status.toLowerCase() === 'active';
    const candidateActive = tenant.status.toLowerCase() === 'active';
    if (!existingActive && candidateActive) {
      byCode.set(code, tenant);
    }
  }

  return Array.from(byCode.values()).sort((a, b) => a.name.localeCompare(b.name));
}

/** Match a loaded tenant by UUID, hospital_code, or either form of the identifier. */
export function matchHospitalTenantByIdentifier(
  tenants: SuperAdminHospitalTenant[],
  identifier?: string | null,
): SuperAdminHospitalTenant | null {
  const target = String(identifier ?? '').trim();
  if (!target) return null;

  const code = target.toUpperCase();
  return (
    tenants.find(
      (tenant) =>
        tenant.id === target ||
        tenant.id.toUpperCase() === code ||
        tenant.hospital_code.trim().toUpperCase() === code,
    ) ?? null
  );
}

function isVisibleSuperAdminTenant(tenant: SuperAdminHospitalTenant): boolean {
  if (!isBlockedSuperAdminTenantId(tenant.id)) return true;
  return tenant.hospital_code.trim().toUpperCase() === REGAL_HOSPITAL_CODE;
}

/**
 * Resolve one tenant by UUID or hospital_code (e.g. HOSP-01).
 * Falls back to the first active hospital when the identifier is missing or stale.
 */
export async function fetchSuperAdminHospitalTenantByIdentifier(
  supabase: SupabaseClient,
  targetIdentifier?: string | null,
): Promise<SuperAdminHospitalTenant | null> {
  const target = String(targetIdentifier ?? REGAL_HOSPITAL_CODE).trim();
  const codeCandidate = target.toUpperCase();

  const { data: tenant, error } = await supabase
    .from('hospitals')
    .select('id, hospital_code, name, city, status, facility_code, is_active')
    .or(`id.eq.${target},hospital_code.eq.${codeCandidate}`)
    .maybeSingle();

  if (!error && tenant) {
    const normalized = normalizeHospitalTenantRow(asRecord(tenant));
    if (normalized && isVisibleSuperAdminTenant(normalized)) {
      return normalized;
    }
  }

  const { data: fallbackTenant, error: fallbackError } = await supabase
    .from('hospitals')
    .select('id, hospital_code, name, city, status, facility_code, is_active')
    .eq('is_active', true)
    .order('name', { ascending: true })
    .limit(1)
    .maybeSingle();

  if (fallbackError) {
    console.warn('[super-admin] hospital tenant fallback failed:', fallbackError.message);
    return null;
  }

  if (!fallbackTenant) return null;

  const normalizedFallback = normalizeHospitalTenantRow(asRecord(fallbackTenant));
  if (!normalizedFallback || !isVisibleSuperAdminTenant(normalizedFallback)) {
    return null;
  }

  return normalizedFallback;
}

const CUSTOM_HOSPITALS_KEY = 'curasync_custom_hospitals';

export function getCustomHospitalTenants(): SuperAdminHospitalTenant[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CUSTOM_HOSPITALS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed
        .map((row) => normalizeHospitalTenantRow(asRecord(row)))
        .filter((row): row is SuperAdminHospitalTenant => row !== null);
    }
  } catch (err) {
    console.warn('[super-admin] Error reading custom hospitals from storage:', err);
  }
  return [];
}

export function saveCustomHospitalTenant(tenant: Partial<SuperAdminHospitalTenant>): void {
  if (typeof window === 'undefined') return;
  try {
    const existing = getCustomHospitalTenants();
    const code = String(tenant.hospital_code ?? tenant.id ?? '').trim().toUpperCase();
    if (!code) return;

    const normalized: SuperAdminHospitalTenant = {
      id: String(tenant.id ?? code),
      hospital_code: code,
      name: String(tenant.name ?? 'Hospital').trim(),
      city: String(tenant.city ?? 'Bengaluru').trim(),
      status: String(tenant.status ?? 'Active').trim(),
      facility_code: tenant.facility_code ? String(tenant.facility_code).trim() : undefined,
    };

    const filtered = existing.filter(
      (t) => t.hospital_code.toUpperCase() !== code && t.id !== normalized.id,
    );
    filtered.push(normalized);
    localStorage.setItem(CUSTOM_HOSPITALS_KEY, JSON.stringify(filtered));
  } catch (err) {
    console.warn('[super-admin] Error saving custom hospital to storage:', err);
  }
}

export function deleteCustomHospitalTenant(idOrCode: string): void {
  if (typeof window === 'undefined') return;
  try {
    const target = idOrCode.trim().toUpperCase();
    const existing = getCustomHospitalTenants();
    const filtered = existing.filter(
      (t) => t.hospital_code.toUpperCase() !== target && t.id.toUpperCase() !== target,
    );
    localStorage.setItem(CUSTOM_HOSPITALS_KEY, JSON.stringify(filtered));
  } catch (err) {
    console.warn('[super-admin] Error deleting custom hospital from storage:', err);
  }
}

/** Load connected tenants from `public.hospitals` and local persistent storage. */
export async function fetchSuperAdminHospitalTenants(
  supabase?: SupabaseClient | null,
): Promise<SuperAdminHospitalTenant[]> {
  const localHospitals = getCustomHospitalTenants();
  let remoteRows: Record<string, unknown>[] = [];

  if (supabase) {
    try {
      const timeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('Hospitals query timeout')), 4000),
      );
      const { data, error } = await Promise.race([
        supabase
          .from('hospitals')
          .select('id, hospital_code, name, city, status, facility_code, is_active')
          .order('name', { ascending: true }),
        timeoutPromise,
      ]);

      if (!error && Array.isArray(data)) {
        remoteRows = data as Record<string, unknown>[];
      }
    } catch (err) {
      console.warn('[super-admin] hospitals load failed:', err);
    }
  }

  const combined = [...remoteRows, ...localHospitals];
  const normalized = combined
    .map((row) => normalizeHospitalTenantRow(asRecord(row)))
    .filter((row): row is SuperAdminHospitalTenant => row !== null)
    .filter((row) => row.status.toLowerCase() !== 'inactive');

  let result = dedupeHospitalTenantsByCode(normalized).filter(isVisibleSuperAdminTenant);

  if (!result.some((t) => t.hospital_code === REGAL_HOSPITAL_CODE || t.id === REGAL_HOSPITAL_CODE)) {
    result = [
      {
        id: '11111111-1111-1111-1111-111111111111',
        hospital_code: REGAL_HOSPITAL_CODE,
        name: 'REGAL MULTISPECIALITY HOSPITAL',
        city: 'Bengaluru, India',
        status: 'Active Node',
      },
      ...result,
    ];
  }

  return result;
}

/** Badge label for tenant cards — always `hospital_code`. */
export function formatHospitalTenantBadge(tenant: Pick<SuperAdminHospitalTenant, 'hospital_code'>): string {
  return tenant.hospital_code.trim().toUpperCase();
}
