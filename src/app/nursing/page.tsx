'use client';

import { ClipboardCheck, HeartPulse, Pill } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function NursingPage() {
  return (
    <ModulePageShell
      title="Nursing Station"
      description="Nursing shift checklists, medication administration logs, and ward task orchestration."
      icon={HeartPulse}
      badge="Clinical Services"
      kpis={[
        { title: 'Nurses On Duty', value: '50', trend: '12 wards covered', icon: HeartPulse, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'MAR Due', value: '18', trend: 'Next cycle in 20 mins', icon: Pill, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
        { title: 'Shift Tasks Open', value: '27', trend: '91% checklist completion', icon: ClipboardCheck, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
        { title: 'Critical Observations', value: '4', trend: 'Flagged to charge nurse', icon: HeartPulse, bg: 'bg-rose-50', iconClassName: 'text-rose-600' },
      ]}
      panels={[
        { title: 'Shift Checklist Console', description: 'Opening, mid-shift, and handoff task verification.', placeholder: 'Nursing shift checklists with ward-level completion tracking', span: 'wide' },
        { title: 'Medication Administration Log', description: 'MAR charting, missed dose alerts, and PRN audit.', placeholder: 'Medication administration record and exception log' },
        { title: 'Nursing Handoff Board', description: 'SBAR summaries and pending care actions.', placeholder: 'Inter-shift handoff and escalation queue' },
      ]}
    />
  );
}
