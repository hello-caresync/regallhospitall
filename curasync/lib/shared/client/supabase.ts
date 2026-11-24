import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export interface SupabaseEnvConfig {
  url: string;
  anonKey: string;
}

const DEFAULT_SUPABASE_URL = 'https://anmhgtekjfiknvoxkbmv.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFubWhndGVramZpa252b3hrYm12Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE4NTU0ODcsImV4cCI6MjA5NzQzMTQ4N30.yJ0QS2y-_FFAuGl36cv1HuPgEn_5ZMV06q7TgWt1t60';

/** Resolve Supabase credentials from process environment (server / edge safe). */
export function resolveSupabaseEnv(): SupabaseEnvConfig {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL ?? DEFAULT_SUPABASE_URL;
  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.SUPABASE_ANON_KEY ?? DEFAULT_SUPABASE_ANON_KEY;

  return { url, anonKey };
}

/** Headless Supabase client factory — no Next.js or React dependencies. */
export function createHeadlessSupabaseClient(
  config?: Partial<SupabaseEnvConfig>,
): SupabaseClient {
  const resolved = config?.url && config?.anonKey ? (config as SupabaseEnvConfig) : resolveSupabaseEnv();
  return createClient(resolved.url, resolved.anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** Optional table name registry for typed service layers (extend as schema matures). */
export const SUPABASE_TABLES = {
  auditLogs: 'audit_logs',
  systemEvents: 'system_events',
  telemetry: 'system_telemetry',
} as const;

export type SupabaseTableName = (typeof SUPABASE_TABLES)[keyof typeof SUPABASE_TABLES];
