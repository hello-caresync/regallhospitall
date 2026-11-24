'use client';

import { ClipboardList, Stethoscope, Thermometer } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function OpdPage() {
  return (
    <ModulePageShell
      title="OPD Management"
      description="Outpatient consultation tracker, vitals intake log, and consult-room throughput monitoring."
      icon={Stethoscope}
      badge="Clinical Services"
      kpis={[
        { title: 'Live OPD Count', value: '142', trend: '+18% vs yesterday', icon: Stethoscope, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Consults In Progress', value: '38', trend: 'Avg duration 11 mins', icon: ClipboardList, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
        { title: 'Vitals Pending', value: '19', trend: 'Nursing desk clearing backlog', icon: Thermometer, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
        { title: 'Rooms Active', value: '22', trend: '6 overflow lanes open', icon: Stethoscope, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
      ]}
      panels={[
        { title: 'Consultation Tracker', description: 'Provider queue and room assignment board.', placeholder: 'Outpatient consultation tracker with live consult status', span: 'wide' },
        { title: 'Vitals Intake Log', description: 'Triage vitals capture and nursing sign-off.', placeholder: 'Vitals intake log and abnormal flag stream' },
        { title: 'Referral Handoffs', description: 'Cross-department routing and follow-up slots.', placeholder: 'Referral and diagnostics order pipeline' },
      ]}
    />
  );
}
