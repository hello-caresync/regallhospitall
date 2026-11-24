export const DEFAULT_SUPABASE_URL = 'https://anmhgtekjfiknvoxkbmv.supabase.co';
export const DEFAULT_SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFubWhndGVramZpa252b3hrYm12Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE4NTU0ODcsImV4cCI6MjA5NzQzMTQ4N30.yJ0QS2y-_FFAuGl36cv1HuPgEn_5ZMV06q7TgWt1t60';

/** Normalized public Supabase credentials for browser + server clients. */
export function normalizeSupabaseUrl(raw: string | undefined): string {
  const trimmed = raw?.trim().replace(/\/+$/, '');
  return trimmed || DEFAULT_SUPABASE_URL;
}

export function normalizeSupabaseAnonKey(raw: string | undefined): string {
  const trimmed = raw?.trim();
  return trimmed || DEFAULT_SUPABASE_ANON_KEY;
}

export function readPublicSupabaseEnv(): { url: string; anonKey: string } {
  return {
    url: normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL),
    anonKey: normalizeSupabaseAnonKey(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
  };
}
