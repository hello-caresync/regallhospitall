"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { createBrowserClient } from "@supabase/ssr";

type AppointmentMetricRow = {
  status: string | null;
  estimated_duration: number | null;
};

type ClinicMetrics = {
  activeStaff: number;
  completedTreatments: number;
  totalTimeAllocatedHours: number;
  cancellationRatio: number;
};

const INITIAL_METRICS: ClinicMetrics = {
  activeStaff: 0,
  completedTreatments: 0,
  totalTimeAllocatedHours: 0,
  cancellationRatio: 0,
};

function calculateMetrics(
  activeStaff: number,
  appointments: AppointmentMetricRow[]
): ClinicMetrics {
  const totalCount = appointments.length;
  let completedTreatments = 0;
  let cancelledCount = 0;
  let totalCompletedMinutes = 0;

  for (const appointment of appointments) {
    const status = appointment.status?.trim() ?? "";

    if (status === "Completed") {
      completedTreatments += 1;
      totalCompletedMinutes += appointment.estimated_duration ?? 0;
    }

    if (status.toLowerCase() === "cancelled") {
      cancelledCount += 1;
    }
  }

  const cancellationRatio =
    totalCount === 0 ? 0 : (cancelledCount / totalCount) * 100;

  return {
    activeStaff,
    completedTreatments,
    totalTimeAllocatedHours: totalCompletedMinutes / 60,
    cancellationRatio,
  };
}

type MetricCardProps = {
  label: string;
  value: string;
  className: string;
};

function MetricCard({ label, value, className }: MetricCardProps) {
  return (
    <article
      className={`rounded-2xl border p-6 shadow-sm ${className}`}
    >
      <p className="text-sm font-bold uppercase tracking-wider opacity-80">
        {label}
      </p>
      <p className="mt-4 text-3xl font-bold">{value}</p>
    </article>
  );
}

export default function ReportsPage() {
  const [metrics, setMetrics] = useState<ClinicMetrics>(INITIAL_METRICS);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const supabase = useMemo(
    () =>
      createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      ),
    []
  );

  useEffect(() => {
    let isMounted = true;

    async function fetchReportData() {
      setLoading(true);
      setFetchError(null);

      const [doctorsResult, appointmentsResult] = await Promise.all([
        supabase.from("doctors").select("*", { count: "exact", head: true }),
        supabase.from("appointments").select("status, estimated_duration"),
      ]);

      if (!isMounted) {
        return;
      }

      if (doctorsResult.error || appointmentsResult.error) {
        const message =
          doctorsResult.error?.message ??
          appointmentsResult.error?.message ??
          "Unable to load clinic metrics.";
        setFetchError(message);
        setMetrics(INITIAL_METRICS);
        setLoading(false);
        return;
      }

      const activeStaff = doctorsResult.count ?? 0;
      const appointments =
        (appointmentsResult.data ?? []) as AppointmentMetricRow[];

      setMetrics(calculateMetrics(activeStaff, appointments));
      setLoading(false);
    }

    fetchReportData();

    return () => {
      isMounted = false;
    };
  }, [supabase]);

  return (
    <div className="flex min-h-screen bg-[#F5D0CE] font-sans text-zinc-900">
      <aside className="flex w-64 shrink-0 flex-col bg-[#2A9D8F] p-6 text-white shadow-xl">
        <div className="mb-8 flex items-center gap-3 border-b border-white/20 pb-5">
          <div className="h-7 w-7 rounded-lg bg-white/30" />
          <span className="text-xl font-bold tracking-wide">CareSync</span>
        </div>

        <nav className="flex flex-col gap-1.5">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/70 transition-colors hover:bg-white/10"
          >
            Dashboard
          </Link>
          <Link
            href="/dashboard/patients"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/70 transition-colors hover:bg-white/10"
          >
            Patient List
          </Link>
          <Link
            href="/dashboard/reports"
            className="flex items-center gap-3 rounded-xl bg-white/20 px-4 py-3 text-sm font-semibold text-white shadow-inner"
          >
            Reports
          </Link>
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto p-8">
        <header className="mb-10 border-b border-black/5 pb-6">
          <h1 className="text-3xl font-extrabold text-[#2A9D8F] sm:text-4xl">
            Clinic Metrics & Analytics
          </h1>
          <p className="mt-2 text-base text-zinc-700">
            Real-time operational insights derived from staff records and
            appointment history.
          </p>
        </header>

        {loading ? (
          <div className="rounded-2xl border border-teal-200 bg-white/60 p-16 text-center shadow-sm">
            <p className="text-base font-semibold text-[#2A9D8F]">
              Calculating operation metrics...
            </p>
          </div>
        ) : fetchError ? (
          <div className="rounded-2xl border border-dashed border-red-300 bg-white/60 p-12 text-center shadow-sm">
            <p className="text-lg font-bold text-red-800">
              Failed to calculate operation metrics.
            </p>
            <p className="mt-2 text-sm text-red-700/80">{fetchError}</p>
          </div>
        ) : (
          <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              label="Active Staff"
              value={metrics.activeStaff.toLocaleString()}
              className="border-amber-200 bg-[#FEF3C7] text-amber-950"
            />
            <MetricCard
              label="Completed Treatments"
              value={metrics.completedTreatments.toLocaleString()}
              className="border-emerald-200 bg-[#D1FAE5] text-emerald-950"
            />
            <MetricCard
              label="Total Time Allocated"
              value={`${metrics.totalTimeAllocatedHours.toFixed(2)} hrs`}
              className="border-purple-200 bg-[#F3E8FF] text-purple-950"
            />
            <MetricCard
              label="Cancellation Ratio"
              value={`${metrics.cancellationRatio.toFixed(1)}%`}
              className="border-pink-200 bg-[#FCE7F3] text-pink-950"
            />
          </section>
        )}
      </main>
    </div>
  );
}
