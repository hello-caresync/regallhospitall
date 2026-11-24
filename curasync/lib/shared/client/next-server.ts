/**
 * Next.js App Router adapter — optional import from API routes / Server Actions only.
 * Keeps @supabase/ssr out of the core service graph.
 */
export async function createNextServerSupabaseClient(): Promise<
  import('@supabase/supabase-js').SupabaseClient
> {
  const { createServerClient } = await import('@supabase/ssr');
  const { cookies } = await import('next/headers');

  const cookieStore = await cookies();

  const defaultUrl = 'https://anmhgtekjfiknvoxkbmv.supabase.co';
  const defaultKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFubWhndGVramZpa252b3hrYm12Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE4NTU0ODcsImV4cCI6MjA5NzQzMTQ4N30.yJ0QS2y-_FFAuGl36cv1HuPgEn_5ZMV06q7TgWt1t60';

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || defaultUrl,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || defaultKey,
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
            /* Server Component read-only cookie context */
          }
        },
      },
    },
  );
}
