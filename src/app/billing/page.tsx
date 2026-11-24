'use client';

import { CreditCard, FileText, TrendingUp } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function BillingPage() {
  return (
    <ModulePageShell
      title="Billing & Revenue"
      description="Invoicing ledger data tables, GST compliance tracking, and revenue auditing workflows."
      icon={CreditCard}
      badge="Business Operations"
      kpis={[
        { title: "Today's Revenue", value: '₹4,82,900', trend: '+8% above target', icon: TrendingUp, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
        { title: 'Open Invoices', value: '156', trend: '42 pending clearance', icon: FileText, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Discharge Holds', value: '5', trend: 'Awaiting payment signoff', icon: CreditCard, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
        { title: 'Write-offs Today', value: '₹12,400', trend: 'Within approval limits', icon: TrendingUp, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
      ]}
      panels={[
        { title: 'Invoicing Ledger', description: 'Line-item assembly, GST split, and payer mapping.', placeholder: 'Invoicing ledger data tables with revenue audit trails', span: 'wide' },
        { title: 'Revenue Audit Stream', description: 'Adjustments, discounts, and package bundle trace.', placeholder: 'Revenue auditing and adjustment approval queue' },
        { title: 'Discharge Clearance', description: 'Final bill release and receipt generation.', placeholder: 'Discharge billing clearance and receipt dispatch panel' },
      ]}
    />
  );
}
