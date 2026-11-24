'use client';

import { AppShell } from '@nexora/components';

export default function Home() {
  return (
    <AppShell
      title="Executive Command Center"
      subtitle="Manager · Phase 1"
      badge="MANAGER"
    >
      <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
        Monitor hospital performance, financial KPIs, operational alerts, and
        cross-department metrics from a single executive command center.
      </p>
    </AppShell>
  );
}
