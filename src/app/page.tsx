'use client';

import { useEffect, useState } from 'react';

import { supabase } from '@/lib/supabaseClient';

type VendorRow = Record<string, unknown>;

export default function SupabaseVendorsTestPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<VendorRow[] | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadVendors() {
      setLoading(true);
      setError(null);

      const { data: rows, error: fetchError } = await supabase.from('vendors').select('*');

      if (cancelled) return;

      if (fetchError) {
        setError(fetchError.message);
        setData(null);
      } else {
        setData(rows ?? []);
        setError(null);
      }

      setLoading(false);
    }

    void loadVendors().catch((err: unknown) => {
      if (cancelled) return;
      setError(err instanceof Error ? err.message : 'Unexpected error loading vendors');
      setData(null);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 p-8 font-sans">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Supabase connection test</h1>
        <p className="mt-1 text-sm text-slate-600">
          Verifying client access to the <code className="rounded bg-slate-100 px-1">vendors</code> table.
        </p>
      </header>

      {loading ? (
        <p className="text-sm font-medium text-slate-600" role="status" aria-live="polite">
          Loading vendors…
        </p>
      ) : null}

      {!loading && error ? (
        <div
          role="alert"
          className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
        >
          {error}
        </div>
      ) : null}

      {!loading && !error && data !== null ? (
        <div className="rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-3 text-emerald-950">
          <p className="text-sm font-semibold text-emerald-900">
            Connection successful · {data.length} row{data.length === 1 ? '' : 's'}
          </p>
          <pre className="mt-3 max-h-[480px] overflow-auto rounded-md border border-emerald-200 bg-white/90 p-4 text-xs leading-relaxed text-slate-800">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      ) : null}
    </main>
  );
}
