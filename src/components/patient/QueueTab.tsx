import type { QueueToken } from "@/src/lib/patient/types";

type QueueTabProps = {
  token: QueueToken | null;
  loading: boolean;
  waitMinutes: number;
  onCheckInHint: () => void;
};

export function QueueTab({
  token,
  loading,
  waitMinutes,
  onCheckInHint,
}: QueueTabProps) {
  if (loading) {
    return (
      <p className="text-sm font-medium text-slate-700">
        Synchronizing live queue data...
      </p>
    );
  }

  if (!token) {
    return (
      <div className="rounded-2xl border border-dashed border-amber-300 bg-amber-50 p-10 text-center">
        <p className="text-base font-semibold text-slate-900">
          No active queue token
        </p>
        <p className="mt-2 text-sm text-slate-700">
          You have not checked in yet. Use the Instant Self Check-In button in
          the top bar to join the live queue.
        </p>
        <button
          type="button"
          onClick={onCheckInHint}
          className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Go to Check-In
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-xl font-bold text-indigo-900">Live Queue Tracking</h2>
        <p className="mt-1 text-sm text-slate-700">
          Real-time updates synced from clinic queue services
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        <article className="rounded-2xl border border-indigo-200 bg-indigo-50 p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wide text-indigo-900">
            Your Token
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {token.token_number}
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-700">
            Now Serving
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {token.current_serving_number ?? "—"}
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-700">
            Patients Ahead
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {token.patients_ahead ?? 0}
          </p>
        </article>
      </div>

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center shadow-sm">
        <p className="text-sm font-semibold text-emerald-900">
          Estimated wait remaining
        </p>
        <p className="mt-2 text-5xl font-bold tabular-nums text-slate-900">
          {waitMinutes}
          <span className="ml-2 text-lg font-semibold text-slate-700">min</span>
        </p>
        <p className="mt-2 text-xs text-slate-700">
          Status:{" "}
          <span className="font-semibold capitalize text-slate-900">
            {token.status}
          </span>
        </p>
      </div>
    </div>
  );
}
