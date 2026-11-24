import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export interface SupabaseEnvConfig {
  url: string;
  anonKey: string;
}

export function resolveSupabaseEnv(): SupabaseEnvConfig {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL;
  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error('@nexora/auth: Missing Supabase environment variables');
  }

  return { url, anonKey };
}

export function createHeadlessSupabaseClient(
  config?: Partial<SupabaseEnvConfig>,
): SupabaseClient {
  const resolved =
    config?.url && config?.anonKey ? (config as SupabaseEnvConfig) : resolveSupabaseEnv();
  return createClient(resolved.url, resolved.anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function createNextServerSupabaseClient(): Promise<SupabaseClient> {
  const { createServerClient } = await import('@supabase/ssr');
  const { cookies } = await import('next/headers');
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            /* read-only cookie context */
          }
        },
      },
    },
  );
}

export async function createNextMiddlewareSupabaseClient(
  request: import('next/server').NextRequest,
  response: import('next/server').NextResponse,
): Promise<SupabaseClient> {
  const { createServerClient } = await import('@supabase/ssr');

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );
}
