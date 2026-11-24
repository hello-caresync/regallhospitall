"use client";

import { useCallback, useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";

type RealtimeEvent = "INSERT" | "UPDATE" | "DELETE" | "*";

type UseRealtimeSubscriptionOptions<T> = {
  supabase: SupabaseClient;
  table: string;
  event?: RealtimeEvent;
  filter?: string;
  enabled?: boolean;
  fetchRow: () => Promise<T | null>;
};

type UseRealtimeSubscriptionResult<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
};

export function useRealtimeSubscription<T>({
  supabase,
  table,
  event = "*",
  filter,
  enabled = true,
  fetchRow,
}: UseRealtimeSubscriptionOptions<T>): UseRealtimeSubscriptionResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const row = await fetchRow();
      setData(row);
      setError(null);
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Failed to synchronize data."
      );
    } finally {
      setLoading(false);
    }
  }, [fetchRow]);

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return;
    }

    void refresh();

    const channel = supabase.channel(`realtime-${table}-${filter ?? "all"}`);

    channel.on(
      "postgres_changes",
      {
        event,
        schema: "public",
        table,
        ...(filter ? { filter } : {}),
      },
      () => {
        void refresh();
      }
    );

    channel.subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [supabase, table, event, filter, enabled, refresh]);

  return { data, loading, error, refresh };
}
