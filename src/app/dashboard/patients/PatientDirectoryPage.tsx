'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';

interface AppointmentDirectoryRow {
  id: string;
  appointment_time: string;
  status: string;
  patient_id: string;
  doctor_id: string;
  doctors: {
    full_name: string;
  } | null;
  patients?: {
    full_name: string;
  } | null;
}

export default function PatientDirectoryPage() {
  const supabase = createClient();
  const [appointments, setAppointments] = useState<AppointmentDirectoryRow[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    async function fetchMasterDirectory() {
      try {
        setLoading(true);
        setErrorMessage(null);

        const { data, error } = await supabase
          .from('appointments')
          .select(`
            id,
            appointment_time,
            status,
            patient_id,
            doctor_id,
            doctors:profiles!appointments_doctor_id_fkey(full_name),
            patients:profiles!appointments_patient_id_fkey(full_name)
          `);

        if (error) throw error;

        if (data) {
          setAppointments(data as unknown as AppointmentDirectoryRow[]);
        }
      } catch (err: unknown) {
        console.error(err);
        const message = err instanceof Error ? err.message : 'Failed parsing database schema indexes.';
        setErrorMessage(message);
      } finally {
        setLoading(false);
      }
    }

    fetchMasterDirectory();
  }, [supabase]);

  const filteredAppointments = appointments.filter((app) => {
    const doctorName = app.doctors?.full_name?.toLowerCase() || '';
    const patientName = app.patients?.full_name?.toLowerCase() || '';
    const statusText = app.status.toLowerCase();
    const matches = searchTerm.toLowerCase();

    return doctorName.includes(matches) || patientName.includes(matches) || statusText.includes(matches);
  });

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans text-slate-900">
      <div className="mx-auto max-w-6xl space-y-8">
        
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#007063] sm:text-4xl">Master Patient Directory</h1>
            <p className="mt-2 text-base text-slate-600">Comprehensive operational overview of aggregated clinic records and diagnostic histories.</p>
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by patient name or condition..."
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base shadow-2xs focus:border-[#007063] focus:outline-none sm:w-80"
          />
        </div>

        {errorMessage && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center shadow-xs">
            <h3 className="text-lg font-bold text-rose-900">Unable to compile directory indexes.</h3>
            <p className="mt-2 text-base text-rose-800/90">{errorMessage}</p>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center gap-4 py-24 text-slate-600">
            <svg className="h-10 w-10 animate-spin text-[#007063]" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <p className="text-sm font-semibold uppercase tracking-wider">Syncing Schema Cache...</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            {filteredAppointments.length === 0 ? (
              <div className="p-16 text-center text-base text-slate-500">
                No matching clinical appointment index profiles found in this layout sector.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-sm font-bold uppercase tracking-wider text-slate-700">
                      <th className="px-6 py-4">Appointment ID</th>
                      <th className="px-6 py-4">Patient Profile Name</th>
                      <th className="px-6 py-4">Assigned Attending Doctor</th>
                      <th className="px-6 py-4">Scheduled Timestamp</th>
                      <th className="px-6 py-4">Operational Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredAppointments.map((app) => (
                      <tr key={app.id} className="transition-colors hover:bg-slate-50/80">
                        <td className="px-6 py-4 font-mono text-sm text-slate-600">{app.id}</td>
                        <td className="px-6 py-4 text-base font-semibold text-slate-900">{app.patients?.full_name || 'Anonymous Patient'}</td>
                        <td className="px-6 py-4 text-base font-medium text-slate-700">{app.doctors?.full_name || 'Staff Unassigned'}</td>
                        <td className="px-6 py-4 font-mono text-sm text-slate-600">
                          {new Date(app.appointment_time).toLocaleString()}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-block rounded-md px-3 py-1 text-sm font-semibold uppercase tracking-wide ${
                            app.status === 'scheduled' ? 'border border-amber-200 bg-amber-50 text-amber-800' :
                            app.status === 'completed' ? 'border border-emerald-200 bg-emerald-50 text-emerald-800' :
                            'bg-slate-100 text-slate-700'
                          }`}>
                            {app.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
