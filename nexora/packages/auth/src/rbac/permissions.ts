import type { NexoraAppRole } from '../types/nexora-session';

/** Default permission bundles per Nexora app role */
export const DEFAULT_ROLE_PERMISSIONS: Record<NexoraAppRole, string[]> = {
  hospital: [
    'read:emr',
    'write:prescriptions',
    'override:invoices',
    'manage:inventory',
    'approve:po',
    'access:audit',
    'manage:settings',
  ],
  doctor: ['read:emr', 'write:prescriptions', 'read:appointments', 'sign:charts'],
  patient: ['read:own_records', 'book:appointments', 'download:reports'],
  vendor: ['read:po', 'submit:delivery', 'manage:catalog', 'view:payments'],
  manager: ['access:audit', 'read:reports', 'approve:finance', 'view:analytics'],
};

export function resolvePermissionsForRole(
  role: NexoraAppRole,
  profilePermissions?: string[] | null,
): string[] {
  if (profilePermissions && profilePermissions.length > 0) {
    return [...new Set(profilePermissions)];
  }
  return [...DEFAULT_ROLE_PERMISSIONS[role]];
}
