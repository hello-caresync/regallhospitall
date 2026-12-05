import type { SupabaseClient } from '@supabase/supabase-js';

import { normalizeCredentialRole, resolveCredentialDashboardRoute } from '@/lib/auth/hospitalAuth';
import { REGAL_HOSPITAL_CODE, REGAL_HOSPITAL_NAME } from '@/lib/regal/constants';

export const HOSPITAL_STAFF_DIRECTORY_COLUMNS =
  'id, hospital_id, staff_id_code, full_name, email, passcode_key, role, department, is_active, created_at, updated_at';

export type SuperAdminStaffCredentialRow = Record<string, unknown> & {
  id: string;
  hospital_id: string;
  hospital_name: string;
  full_name: string;
  email: string;
  department: string;
  role: string;
  passcode_key: string;
  staff_id_code: string;
  portal_access: string;
  is_active: boolean;
  created_at?: string;
};

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' ? (value as Record<string, unknown>) : {};
}

function sanitizeTenantFilterValue(value: string): string {
  return value.trim().replace(/[^0-9a-zA-Z-]/g, '');
}

function resolveStaffBadgeCode(row: Record<string, unknown>): string {
  return String(row.staff_id_code ?? row.id ?? '').trim().toUpperCase();
}

/** Map a `hospital_staff` row — no merges, mocks, or legacy tables. */
export function mapSuperAdminStaffCredentialRow(
  row: Record<string, unknown>,
): SuperAdminStaffCredentialRow | null {
  const id = String(row.id ?? '').trim();
  const fullName = String(row.full_name ?? '').trim();
  if (!id || !fullName) return null;

  const role = String(row.role ?? 'Staff').trim();
  const staffCode = resolveStaffBadgeCode(row);
  const hospitalId = String(row.hospital_id ?? REGAL_HOSPITAL_CODE).trim();
  const normalizedRole = normalizeCredentialRole(role);

  return {
    id,
    hospital_id: hospitalId,
    hospital_name: REGAL_HOSPITAL_NAME,
    full_name: fullName,
    email: String(row.email ?? '').trim().toLowerCase(),
    department: String(row.department ?? 'Operations').trim(),
    role,
    passcode_key: String(row.passcode_key ?? '').trim(),
    staff_id_code: staffCode,
    portal_access: resolveCredentialDashboardRoute(normalizedRole),
    is_active: row.is_active !== false,
    created_at: row.created_at ? String(row.created_at) : undefined,
  };
}

function mapStaffCredentialRows(data: unknown[] | null): SuperAdminStaffCredentialRow[] {
  return (data ?? [])
    .map((row) => mapSuperAdminStaffCredentialRow(asRecord(row)))
    .filter((row): row is SuperAdminStaffCredentialRow => row !== null);
}

function dedupeStaffRows(rows: Record<string, unknown>[]): Record<string, unknown>[] {
  const seen = new Set<string>();
  const merged: Record<string, unknown>[] = [];

  for (const row of rows) {
    const key =
      String(row.id ?? '').trim() ||
      String(row.email ?? '').trim().toLowerCase() ||
      resolveStaffBadgeCode(row);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    merged.push(row);
  }

  return merged;
}

function resolveHospitalIdFilters(activeHospitalId: string, activeHospitalCode: string): string[] {
  const filters = new Set<string>();

  for (const raw of [activeHospitalCode, activeHospitalId, REGAL_HOSPITAL_CODE]) {
    const sanitized = sanitizeTenantFilterValue(raw);
    if (sanitized) filters.add(sanitized);
  }

  return Array.from(filters);
}

const CUSTOM_STAFF_KEY = 'curasync_custom_staff';

export function getCustomHospitalStaff(): SuperAdminStaffCredentialRow[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CUSTOM_STAFF_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed
        .map((row) => mapSuperAdminStaffCredentialRow(asRecord(row)))
        .filter((row): row is SuperAdminStaffCredentialRow => row !== null);
    }
  } catch (err) {
    console.warn('[super-admin] Error reading custom staff from storage:', err);
  }
  return [];
}

export function saveCustomHospitalStaff(staff: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  try {
    const existing = getCustomHospitalStaff();
    const mapped = mapSuperAdminStaffCredentialRow(staff);
    if (!mapped) return;

    const filtered = existing.filter(
      (s) => s.id !== mapped.id && s.email.toLowerCase() !== mapped.email.toLowerCase(),
    );
    filtered.unshift(mapped);
    localStorage.setItem(CUSTOM_STAFF_KEY, JSON.stringify(filtered));
  } catch (err) {
    console.warn('[super-admin] Error saving custom staff to storage:', err);
  }
}

/**
 * Super Admin vault directory — reads from `public.hospital_staff` and custom local staff.
 */
export async function fetchSuperAdminStaffCredentials(
  supabase?: SupabaseClient | null,
): Promise<{ rows: SuperAdminStaffCredentialRow[]; error: string | null }> {
  const localRows = getCustomHospitalStaff();
  let remoteRows: SuperAdminStaffCredentialRow[] = [];

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('hospital_staff')
        .select(HOSPITAL_STAFF_DIRECTORY_COLUMNS)
        .order('created_at', { ascending: false });

      if (!error && Array.isArray(data)) {
        remoteRows = mapStaffCredentialRows(data);
      }
    } catch (err) {
      console.warn('[super-admin] hospital_staff load failed:', err);
    }
  }

  const combined = [...localRows, ...remoteRows];
  const deduped = dedupeStaffRows(combined as Record<string, unknown>[]);
  return { rows: mapStaffCredentialRows(deduped), error: null };
}

/**
 * Tenant-scoped audit roster — filters strictly on `hospital_id` (tenant code or UUID).
 * `public.hospital_staff` has no `hospital_code` column.
 */
export async function fetchSuperAdminTenantStaffCredentials(
  supabase: SupabaseClient | null,
  activeHospitalId: string,
  activeHospitalCode: string,
): Promise<{ rows: SuperAdminStaffCredentialRow[]; error: string | null; raw: unknown[] }> {
  const hospitalIdentifiers = resolveHospitalIdFilters(activeHospitalId, activeHospitalCode);
  const primaryIdentifier = hospitalIdentifiers[0] ?? REGAL_HOSPITAL_CODE;
  const targetIdLower = activeHospitalId.trim().toLowerCase();
  const targetCodeLower = activeHospitalCode.trim().toLowerCase();

  const localRows = getCustomHospitalStaff().filter((row) => {
    const rowHospId = String(row.hospital_id ?? '').trim().toLowerCase();
    const rowHospCode = String(row.hospital_code ?? '').trim().toLowerCase();
    return (
      (targetIdLower && rowHospId === targetIdLower) ||
      (targetCodeLower && (rowHospId === targetCodeLower || rowHospCode === targetCodeLower))
    );
  });

  let remoteData: Record<string, unknown>[] = [];
  if (supabase) {
    try {
      let query = supabase
        .from('hospital_staff')
        .select(HOSPITAL_STAFF_DIRECTORY_COLUMNS)
        .order('created_at', { ascending: false });

      if (hospitalIdentifiers.length === 1) {
        query = query.eq('hospital_id', primaryIdentifier);
      } else {
        const orFilter = hospitalIdentifiers.map((id) => `hospital_id.eq.${id}`).join(',');
        query = query.or(orFilter);
      }

      const { data, error } = await query;

      if (error) {
        console.warn('[super-admin] tenant hospital_staff primary load warning:', error.message);
      } else if (Array.isArray(data)) {
        remoteData = data.map(asRecord);
      }
    } catch (err) {
      console.warn('[super-admin] tenant hospital_staff primary load failed:', err);
    }
  }

  const deduped = dedupeStaffRows([...localRows, ...remoteData]);

  return {
    rows: mapStaffCredentialRows(deduped),
    error: null,
    raw: deduped,
  };
}
