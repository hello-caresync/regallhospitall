'use client';

import { Activity, AlertCircle, Timer } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function QueuePage() {
  return (
    <ModulePageShell
      title="Queue Management"
      description="Live token triage console with real-time wait-time telemetry and priority lane routing."
      icon={Activity}
      badge="Core Operations"
      kpis={[
        { title: 'Active Tokens', value: '47', trend: '14 high-priority lanes', icon: Activity, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Avg Wait Time', value: '14m', trend: 'Within SLA threshold', icon: Timer, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
        { title: 'Delayed Tokens', value: '6', trend: '2 escalated to supervisor', icon: AlertCircle, bg: 'bg-rose-50', iconClassName: 'text-rose-600' },
        { title: 'Counters Open', value: '12', trend: 'All triage desks active', icon: Activity, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
      ]}
      panels={[
        { title: 'Live Token Triage Console', description: 'Real-time queue board with lane prioritization.', placeholder: 'Live-status token triage console with department filters', span: 'wide' },
        { title: 'Priority Escalations', description: 'Stat and emergency token overrides.', placeholder: 'Escalation and recall event stream' },
        { title: 'Wait-Time Analytics', description: 'Rolling average by department and provider.', placeholder: 'Queue velocity and bottleneck heatmap' },
      ]}
    />
  );
}
