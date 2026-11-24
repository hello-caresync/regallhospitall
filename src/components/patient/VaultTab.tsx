import type { MedicalRecord, Prescription } from "@/src/lib/patient/types";

type VaultTabProps = {
  records: MedicalRecord[];
  prescriptions: Prescription[];
  loading: boolean;
};

export function VaultTab({ records, prescriptions, loading }: VaultTabProps) {
  if (loading) {
    return (
      <p className="text-sm font-medium text-slate-700">
        Loading health vault records...
      </p>
    );
  }

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-xl font-bold text-indigo-900">
          Health Records & Vault
        </h2>
        <p className="mt-1 text-sm text-slate-700">
          Hospital EMR integration, medical records, and smart medication
          reminders
        </p>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-base font-bold text-slate-900">
          Hospital EMR Integration
        </h3>
        <p className="mt-1 text-sm text-slate-700">
          Connected to regional EMR endpoints for secure record synchronization.
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          EMR Link Active
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-base font-bold text-slate-900">Medical Records</h3>
        {records.length === 0 ? (
          <p className="mt-4 text-sm text-slate-700">
            No medical records found for this family profile.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-slate-200">
            {records.map((record) => (
              <li key={record.id} className="flex justify-between py-3">
                <div>
                  <p className="font-semibold text-slate-900">{record.title}</p>
                  <p className="text-sm text-slate-700">{record.source}</p>
                </div>
                <p className="text-sm font-medium text-indigo-900">
                  {new Date(record.record_date).toLocaleDateString()}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-2xl border border-amber-200 bg-amber-50 p-6 shadow-sm">
        <h3 className="text-base font-bold text-slate-900">
          Smart Medicine Reminders
        </h3>
        <p className="mt-1 text-sm text-slate-700">
          Daily dosage warnings from active prescriptions
        </p>

        {prescriptions.length === 0 ? (
          <p className="mt-4 text-sm text-slate-700">
            No active prescriptions on file for this profile.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {prescriptions.map((rx) => (
              <li
                key={rx.id}
                className="rounded-xl border border-amber-200 bg-white px-4 py-3"
              >
                <p className="font-semibold text-slate-900">
                  {rx.medication_name}
                </p>
                <p className="text-sm text-slate-700">
                  {rx.dosage} · {rx.frequency}
                </p>
                <p className="mt-2 text-xs font-bold uppercase tracking-wide text-amber-800">
                  ⚠ Daily reminder: Take as prescribed. Do not skip doses.
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
