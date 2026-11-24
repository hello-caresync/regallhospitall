"use client";
import React from "react";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from '@/lib/supabaseClient';

type Appointment = {
  id: string;
  scheduled_slot: string;
  token_number: number | string;
  status: string;
  room_id: string | null;
  users: {
    full_name: string;
  } | null;
};

function normalizeDoctor(
  users: Appointment["users"] | Appointment["users"][]
): Appointment["users"] {
  if (!users) {
    return null;
  }

  return Array.isArray(users) ? (users[0] ?? null) : users;
}

function formatScheduledSlot(isoDate: string): string {
  return new Date(isoDate).toLocaleString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function getTelehealthUrl(roomId: string): string {
  const trimmed = roomId.trim();

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }

  return trimmed;
}

function isActiveTelehealthStatus(status: string): boolean {
  return status === "Scheduled" || status === "In-Consultation";
}

function StatusBadge({ status }: { status: string }) {
  if (status === "Cancelled") {
    return (
      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
        Cancelled
      </span>
    );
  }

  if (status === "Scheduled") {
    return (
      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800 ring-1 ring-blue-200">
        Scheduled
      </span>
    );
  }

  if (status === "Completed") {
    return (
      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
        Completed
      </span>
    );
  }

  if (status === "In-Consultation") {
    return (
      <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900 ring-1 ring-amber-200">
        <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
        In-Consultation
      </span>
    );
  }

  return (
    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-700">
      {status}
    </span>
  );
}

export default function PatientAppointmentsPage() {
  const router = useRouter();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchAppointments() {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (!isMounted) {
        return;
      }

      if (authError || !user) {
        router.replace("/login");
        return;
      }

      const { data, error: dbError } = await supabase
        .from("appointments")
        .select(
          `
          id,
          scheduled_slot,
          token_number,
          status,
          room_id,
          users!appointments_doctor_id_fkey(full_name)
        `
        )
        .eq("patient_id", user.id)
        .order("scheduled_slot", { ascending: true });

      if (!isMounted) {
        return;
      }

      if (dbError) {
        console.error(dbError);
        setError("Failed to load appointments.");
        setAppointments([]);
        setLoading(false);
        return;
      }

      const formatted = (data ?? []).map((item) => {
        const row = item as Appointment & {
          users: Appointment["users"] | Appointment["users"][];
        };

        return {
          ...row,
          users: normalizeDoctor(row.users),
        };
      });

      setAppointments(formatted);
      setLoading(false);
    }

    void fetchAppointments();

    return () => {
      isMounted = false;
    };
  }, [router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div
            className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600"
            aria-hidden="true"
          />
          <p className="text-sm font-medium text-slate-600">
            Loading your appointments...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans text-slate-900">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Your Appointments
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Track queue tokens, visit times, and telehealth access.
          </p>
        </div>
        <button
          type="button"
          onClick={() => router.push("/patient")}
          className="inline-flex w-fit items-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:text-blue-700"
        >
          ← Back to Dashboard
        </button>
      </header>

      {error ? (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {error}
        </div>
      ) : null}

      {appointments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">
          <p className="text-lg font-bold text-slate-900">
            No appointments booked
          </p>
          <p className="mt-2 text-sm text-slate-600">
            When you schedule a visit, it will appear here with your queue token
            and provider details.
          </p>
        </div>
      ) : (
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {appointments.map((appointment) => {
            const showTelehealth =
              Boolean(appointment.room_id?.trim()) &&
              isActiveTelehealthStatus(appointment.status);

            return (
              <article
                key={appointment.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <StatusBadge status={appointment.status} />
                  <div className="rounded-xl bg-blue-50 px-4 py-2 text-center ring-1 ring-blue-100">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                      Queue Token
                    </p>
                    <p className="text-3xl font-black text-blue-900">
                      #{appointment.token_number}
                    </p>
                  </div>
                </div>

                <h2 className="mt-4 text-lg font-bold text-slate-900">
                  Dr. {appointment.users?.full_name ?? "Medical Officer"}
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  {formatScheduledSlot(appointment.scheduled_slot)}
                </p>

                {showTelehealth ? (
                  <a
                    href={getTelehealthUrl(appointment.room_id!)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 block w-full rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-700"
                  >
                    📹 Join Telehealth Call
                  </a>
                ) : (
                  <div className="mt-6 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-center text-xs font-medium text-slate-500">
                    Telehealth link unavailable
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
