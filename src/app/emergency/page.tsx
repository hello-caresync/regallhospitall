'use client';

import { AlertTriangle, ShieldAlert, Siren } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function EmergencyPage() {
  return (
    <ModulePageShell
      title="Emergency & Trauma"
      description="Red-zone tracking layout, triage priority boards, and resuscitation bay status monitoring."
      icon={ShieldAlert}
      badge="Clinical Services"
      kpis={[
        { title: 'Active ER Cases', value: '9', trend: '3 critical red-zone lines', icon: ShieldAlert, bg: 'bg-rose-50', iconClassName: 'text-rose-600' },
        { title: 'Red Zone Occupied', value: '3/4', trend: '1 bay staging cleanup', icon: Siren, bg: 'bg-rose-50', iconClassName: 'text-rose-600' },
        { title: 'Triage Pending', value: '5', trend: 'P1/P2 lanes prioritized', icon: AlertTriangle, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
        { title: 'Ambulance Inbound', value: '2', trend: 'ETA under 8 minutes', icon: Siren, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
      ]}
      panels={[
        { title: 'Red-Zone Tracking Board', description: 'Critical bay occupancy and trauma response status.', placeholder: 'Emergency red-zone tracking layout with bay telemetry', span: 'wide' },
        { title: 'Triage Priority Lanes', description: 'P1–P4 classification and escalation paths.', placeholder: 'Live triage classification and reassignment console' },
        { title: 'Mass Casualty Protocol', description: 'Surge mode readiness and resource pooling.', placeholder: 'Mass casualty activation and resource pooling panel' },
      ]}
    />
  );
}
