'use client';

import { AppShell } from '@nexora/components';

export default function Home() {
  return (
    <AppShell
      title="Vendor SCM Gateway"
      subtitle="Vendor · Phase 1"
      badge="VENDOR"
    >
      <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
        Manage purchase orders, inventory fulfillment, invoices, and delivery
        schedules through a unified supply chain gateway for hospital vendors.
      </p>
    </AppShell>
  );
}
