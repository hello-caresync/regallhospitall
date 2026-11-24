import type { DischargeProgress } from "@/src/lib/patient/types";

const STEPS = [
  { key: "doctor_signoff" as const, label: "Doctor Sign-off" },
  { key: "pharmacy_clearance" as const, label: "Pharmacy Clearance" },
  { key: "insurance_approval" as const, label: "Insurance Approval" },
  { key: "ready_to_go" as const, label: "Ready to Go" },
];

type DischargeTabProps = {
  progress: DischargeProgress | null;
  loading: boolean;
};

export function DischargeTab({ progress, loading }: DischargeTabProps) {
  if (loading) {
    return (
      <p className="text-sm font-medium text-slate-700">
        Loading discharge progress...
      </p>
    );
  }

  if (!progress) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <p className="text-base font-semibold text-slate-900">
          No active discharge workflow
        </p>
        <p className="mt-2 text-sm text-slate-700">
          Discharge milestones will appear here once your care team initiates
          the release process.
        </p>
      </div>
    );
  }

  const completedCount = STEPS.filter((step) => progress[step.key]).length;

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-xl font-bold text-indigo-900">
          Discharge Progress Tracker
        </h2>
        <p className="mt-1 text-sm text-slate-700">
          {completedCount} of {STEPS.length} milestones completed
        </p>
      </header>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="absolute left-4 right-4 top-5 hidden h-1 bg-slate-200 md:block" />
          {STEPS.map((step, index) => {
            const complete = progress[step.key];

            return (
              <div
                key={step.key}
                className="relative z-10 flex flex-1 flex-col items-center text-center"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-bold ${
                    complete
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : "border-slate-300 bg-white text-slate-700"
                  }`}
                >
                  {complete ? "✓" : index + 1}
                </div>
                <p
                  className={`mt-3 text-xs font-semibold ${
                    complete ? "text-emerald-700" : "text-slate-700"
                  }`}
                >
                  {step.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
