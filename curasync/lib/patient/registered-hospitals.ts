import type { SupabaseClient } from '@supabase/supabase-js';

import { extractErrorMessage } from '@/lib/auth/parseAuthError';
import {
  fetchSuperAdminHospitalTenants,
  getCustomHospitalTenants,
} from '@/lib/super-admin/hospital-tenants';

export type RegisteredHospitalOption = {
  id: string;
  name: string;
  code: string | null;
  city: string | null;
  status: string | null;
};

const DEFAULT_FALLBACK_HOSPITALS: RegisteredHospitalOption[] = [
  {
    id: '11111111-1111-1111-1111-111111111111',
    name: 'Regal Hospital',
    code: 'HOSP-01',
    city: 'Bengaluru',
    status: 'Active',
  },
];

/** Load the active hospitals Super Admin creates and lists (remote + local). */
export async function fetchRegisteredHospitals(
  supabase?: SupabaseClient | null,
): Promise<{ hospitals: RegisteredHospitalOption[]; error: string | null }> {
  try {
    const tenants = await fetchSuperAdminHospitalTenants(supabase);

    let hospitals: RegisteredHospitalOption[] = tenants.map((tenant) => ({
      id: tenant.id,
      name: tenant.name,
      code: tenant.hospital_code,
      city: tenant.city,
      status: tenant.status,
    }));

    if (hospitals.length === 0) {
      hospitals = DEFAULT_FALLBACK_HOSPITALS;
    }

    return { hospitals, error: null };
  } catch (err: unknown) {
    const local = getCustomHospitalTenants().map((tenant) => ({
      id: tenant.id,
      name: tenant.name,
      code: tenant.hospital_code,
      city: tenant.city,
      status: tenant.status,
    }));

    const hospitals = local.length > 0 ? local : DEFAULT_FALLBACK_HOSPITALS;
    return {
      hospitals,
      error: null,
    };
  }
}

/** Match profile hospital reference against a registered facility (UUID or tenant code). */
export function profileBelongsToHospital(
  profileHospitalId: string | null | undefined,
  hospital: RegisteredHospitalOption,
): boolean {
  const stored = String(profileHospitalId ?? '')
    .trim()
    .toLowerCase();
  if (!stored) return false;

  const candidates = [hospital.id, hospital.code]
    .map((value) => String(value ?? '').trim().toLowerCase())
    .filter(Boolean);

  return candidates.some((candidate) => candidate === stored);
}

export function formatRegisteredHospitalLabel(hospital: RegisteredHospitalOption): string {
  const code = hospital.code ? ` (${hospital.code})` : '';
  const city = hospital.city ? ` — ${hospital.city}` : '';
  return `${hospital.name}${code}${city}`;
}
