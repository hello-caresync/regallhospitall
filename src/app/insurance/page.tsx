'use client';

import { CheckCircle, ShieldCheck, Timer } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function InsurancePage() {
  return (
    <ModulePageShell
      title="Insurance & TPA"
      description="TPA claims management status boards, pre-authorization queues, and payer reconciliation."
      icon={ShieldCheck}
      badge="Business Operations"
      kpis={[
        { title: 'Insurance Collection', value: '₹2,10,450', trend: '4 TPA settlements clearing', icon: ShieldCheck, bg: 'bg-blue-50', iconClassName: 'text-blue-600' },
        { title: 'Pre-auth Pending', value: '18', trend: '6 stat approvals', icon: Timer, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
        { title: 'Claims Submitted', value: '42', trend: 'Batch #TPA-2026-14', icon: CheckCircle, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
        { title: 'Denials Rework', value: '3', trend: 'Documentation requested', icon: ShieldCheck, bg: 'bg-rose-50', iconClassName: 'text-rose-600' },
      ]}
      panels={[
        { title: 'TPA Claims Status Board', description: 'Authorization, submission, and settlement lifecycle.', placeholder: 'TPA claims management status boards with payer filters', span: 'wide' },
        { title: 'Pre-Authorization Queue', description: 'Pending approvals and clinical justification docs.', placeholder: 'Pre-auth request intake and escalation ledger' },
        { title: 'Payer Reconciliation', description: 'Settlement matching and variance investigation.', placeholder: 'Payer ledger reconciliation and denial rework stream' },
      ]}
    />
  );
}
