export const NEXORA_APPS = ['hospital', 'doctor', 'patient', 'vendor', 'manager'] as const;

export type NexoraAppId = (typeof NEXORA_APPS)[number];

export const NEXORA_MODULES = [
  'auth',
  'notifications',
  'billing',
  'emr',
  'appointments',
  'inventory',
  'procurement',
  'payments',
  'reports',
  'audit',
  'pharmacy',
  'laboratory',
  'radiology',
] as const;

export type NexoraModule = (typeof NEXORA_MODULES)[number];

export type ServiceResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; code?: string };

export const SUPABASE_TABLES = {
  auditLogs: 'audit_logs',
  inventoryLedger: 'inventory_ledger',
  invoices: 'invoices',
  payments: 'payments',
  appointments: 'appointments',
  profiles: 'profiles',
  departments: 'departments',
  services: 'services',
  taxStructures: 'tax_structures',
} as const;

export type SupabaseTableName = (typeof SUPABASE_TABLES)[keyof typeof SUPABASE_TABLES];
