'use client';

import { Calculator, DollarSign, PieChart } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function FinancePage() {
  return (
    <ModulePageShell
      title="Finance & Accounting"
      description="General accounting ledgers, cost-center balancing, and financial close workflows."
      icon={DollarSign}
      badge="Business Operations"
      kpis={[
        { title: 'Net Collections', value: '₹18.4L', trend: 'MTD consolidated', icon: DollarSign, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
        { title: 'Cost Centers', value: '24', trend: 'All within variance band', icon: PieChart, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Pending Journals', value: '9', trend: 'Awaiting controller sign-off', icon: Calculator, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
        { title: 'Close Progress', value: '72%', trend: 'Day 12 of month-end', icon: DollarSign, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
      ]}
      panels={[
        { title: 'General Ledger Console', description: 'Journal entries, trial balance, and account mapping.', placeholder: 'General accounting ledgers with drill-down by cost center', span: 'wide' },
        { title: 'Cost-Center Balancing', description: 'Departmental P&L and budget variance tracking.', placeholder: 'Cost-center balancing and variance investigation grid' },
        { title: 'Financial Close Checklist', description: 'Month-end tasks, reconciliations, and approvals.', placeholder: 'Month-end close checklist and reconciliation status board' },
      ]}
    />
  );
}
