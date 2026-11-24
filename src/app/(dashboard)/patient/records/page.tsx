"use client";
import React from "react";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from '@/lib/supabaseClient';

type PrescriptionItem = {
  name?: string;
  medicine_name?: string;
  dosage?: string;
  frequency?: string;
  days?: number | string;
};

type MedicalRecordRow = {
  id: string;
  created_at: string;
  diagnosis: string | null;
  prescription_json: PrescriptionItem[] | null;
  document_url: string | null;
  doctor_id: string;
  users: {
    full_name: string;
  } | null;
};

function normalizeDoctor(
  users: MedicalRecordRow["users"] | MedicalRecordRow["users"][]
): MedicalRecordRow["users"] {
  if (!users) {
    return null;
  }

  return Array.isArray(users) ? (users[0] ?? null) : users;
}

function getDoctorName(record: MedicalRecordRow): string {
  return normalizeDoctor(record.users)?.full_name ?? "Medical Officer";
}

function formatConsultationDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function getMedicineName(item: PrescriptionItem): string {
  return item.medicine_name ?? item.name ?? "Unnamed medication";
}

function parsePrescriptions(
  value: PrescriptionItem[] | null | unknown
): PrescriptionItem[] {
  if (!value) {
    return [];
  }

  if (Array.isArray(value)) {
    return value;
  }

  return [];
}

function LoadingSkeleton() {
  return (
    <div className="space-y-6">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="h-4 w-40 rounded bg-slate-200" />
          <div className="mt-4 h-6 w-64 rounded bg-slate-200" />
          <div className="mt-6 h-20 rounded-xl bg-slate-100" />
          <div className="mt-4 h-24 rounded-xl bg-slate-100" />
        </div>
      ))}
      <p className="text-center text-sm font-medium text-slate-500">
        Loading your medical history...
      </p>
    </div>
  );
}

export default function PatientRecordsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [records, setRecords] = useState<MedicalRecordRow[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchMedicalHistory() {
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
        .from("medical_records")
        .select(
          `
          id,
          created_at,
          diagnosis,
          prescription_json,
          document_url,
          doctor_id,
          users!medical_records_doctor_id_fkey(full_name)
        `
        )
        .eq("patient_id", user.id)
        .order("created_at", { ascending: false });

      if (!isMounted) {
        return;
      }

      if (dbError) {
        console.error(dbError);
        setError("Failed to load medical history records.");
        setRecords([]);
        setLoading(false);
        return;
      }

      const formatted = (data ?? []).map((item) => {
        const row = item as MedicalRecordRow & {
          users: MedicalRecordRow["users"] | MedicalRecordRow["users"][];
        };

        return {
          ...row,
          users: normalizeDoctor(row.users),
        };
      });

      setRecords(formatted);
      setLoading(false);
    }

    void fetchMedicalHistory();

    return () => {
      isMounted = false;
    };
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <LoadingSkeleton />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
              CuraSync Patient Portal
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
              Medical History & Prescriptions
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Clinical timeline, diagnoses, and digital prescription records.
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

        {records.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">
            <p className="text-lg font-bold text-slate-900">
              No medical history on file
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Completed consultations and prescriptions will appear here as
              your care team documents each visit.
            </p>
            <button
              type="button"
              onClick={() => router.push("/patient")}
              className="mt-6 text-sm font-semibold text-blue-600 hover:text-blue-800"
            >
              Return to Dashboard →
            </button>
          </div>
        ) : (
          <div className="relative space-y-8 before:absolute before:left-[1.125rem] before:top-2 before:h-[calc(100%-1rem)] before:w-0.5 before:bg-blue-100 sm:before:left-[1.375rem]">
            {records.map((record) => {
              const prescriptions = parsePrescriptions(record.prescription_json);

              return (
                <article
                  key={record.id}
                  className="relative rounded-2xl border border-slate-200 bg-white p-6 pl-12 shadow-sm sm:pl-14"
                >
                  <span
                    className="absolute left-3 top-7 h-4 w-4 rounded-full border-4 border-white bg-blue-600 shadow-sm sm:left-4"
                    aria-hidden="true"
                  />

                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                        Attending Physician
                      </p>
                      <h2 className="text-xl font-bold text-slate-900">
                        Dr. {getDoctorName(record)}
                      </h2>
                    </div>
                    <time
                      dateTime={record.created_at}
                      className="text-sm font-medium text-slate-600"
                    >
                      {formatConsultationDate(record.created_at)}
                    </time>
                  </div>

                  <section className="mt-6 rounded-xl border border-slate-100 bg-slate-50 p-4">
                    <h3 className="text-sm font-bold uppercase tracking-wide text-slate-700">
                      Diagnosis
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-800">
                      {record.diagnosis?.trim() ||
                        "No diagnosis notes recorded for this visit."}
                    </p>
                  </section>

                  <section className="mt-4 rounded-xl border border-blue-100 bg-blue-50/40 p-4">
                    <h3 className="text-sm font-bold uppercase tracking-wide text-blue-900">
                      Prescribed Medications
                    </h3>

                    {prescriptions.length === 0 ? (
                      <p className="mt-2 text-sm text-slate-600">
                        No medications were prescribed during this consultation.
                      </p>
                    ) : (
                      <div className="mt-3 overflow-x-auto">
                        <table className="w-full min-w-[420px] text-left text-sm">
                          <thead>
                            <tr className="border-b border-blue-100 text-xs font-bold uppercase tracking-wide text-slate-600">
                              <th className="pb-2 pr-4">Medicine</th>
                              <th className="pb-2 pr-4">Dosage</th>
                              <th className="pb-2">Frequency</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-blue-100/80">
                            {prescriptions.map((item, index) => (
                              <tr key={`${record.id}-rx-${index}`}>
                                <td className="py-2.5 pr-4 font-semibold text-slate-900">
                                  {getMedicineName(item)}
                                </td>
                                <td className="py-2.5 pr-4 text-slate-700">
                                  {item.dosage?.trim() || "—"}
                                </td>
                                <td className="py-2.5 text-slate-700">
                                  {item.frequency?.trim() ||
                                    (item.days ? `${item.days} day(s)` : "—")}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </section>

                  {record.document_url?.trim() ? (
                    <div className="mt-4">
                      <a
                        href={record.document_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50"
                      >
                        View Lab Report →
                      </a>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
