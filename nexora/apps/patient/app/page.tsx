'use client';

import { AppShell } from '@nexora/components';

export default function Home() {
  return (
    <AppShell
      title="Patient Portal"
      subtitle="Patient · Phase 1"
      badge="PATIENT"
    >
      <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
        View appointments, lab results, prescriptions, and billing in one place
        designed for patients and their families to stay connected with care.
      </p>
    </AppShell>
  );
}
