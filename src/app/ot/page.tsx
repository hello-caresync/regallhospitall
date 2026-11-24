'use client';

import { Calendar, Scissors, ShieldCheck } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function OtPage() {
  return (
    <ModulePageShell
      title="Operation Theatre"
      description="Surgical scheduling, sterile field verification, and theater roster coordination."
      icon={Scissors}
      badge="Clinical Services"
      kpis={[
        { title: 'Theaters Active', value: '6/8', trend: '2 turnover in progress', icon: Scissors, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Cases Today', value: '14', trend: '3 emergency add-ons', icon: Calendar, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
        { title: 'WHO Checklist', value: '100%', trend: 'All sign-offs complete', icon: ShieldCheck, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
        { title: 'Delayed Starts', value: '1', trend: 'Anesthesia prep hold', icon: Calendar, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
      ]}
      panels={[
        { title: 'Surgical Schedule Grid', description: 'Theater timeline, team assignments, and turnover slots.', placeholder: 'Operation theatre scheduling and roster timeline', span: 'wide' },
        { title: 'Sterile Field Verification', description: 'Pre-incision safety checklist and instrument trace.', placeholder: 'Surgical safety checklist and instrument count log' },
        { title: 'Anesthesia Roster', description: 'Anesthetist allocation and recovery bay routing.', placeholder: 'Anesthesia team roster and PACU handoff board' },
      ]}
    />
  );
}
