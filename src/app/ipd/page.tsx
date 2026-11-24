'use client';

import { Bed, FileText, HeartPulse } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function IpdPage() {
  return (
    <ModulePageShell
      title="IPD Management"
      description="Inpatient clinical charts, rounding checksheets, and ward census monitoring."
      icon={HeartPulse}
      badge="Clinical Services"
      kpis={[
        { title: 'IPD Census', value: '84', trend: '86% capacity load', icon: Bed, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
        { title: 'Active Charts', value: '84', trend: 'All charts synchronized', icon: FileText, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Rounding Due', value: '12', trend: 'Next cycle in 45 mins', icon: HeartPulse, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
        { title: 'Critical Alerts', value: '3', trend: 'Escalated to attending', icon: HeartPulse, bg: 'bg-rose-50', iconClassName: 'text-rose-600' },
      ]}
      panels={[
        { title: 'Clinical Chart Workspace', description: 'Encounter notes, problem lists, and care plans.', placeholder: 'Inpatient clinical charts and documentation spine', span: 'wide' },
        { title: 'Rounding Checksheets', description: 'Physician and nursing round completion tracker.', placeholder: 'Daily rounding checksheet completion grid' },
        { title: 'Ward Transfer Queue', description: 'Bed moves, upgrades, and isolation requests.', placeholder: 'Inter-ward transfer and bed upgrade ledger' },
      ]}
    />
  );
}
