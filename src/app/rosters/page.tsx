'use client';

import { CalendarDays, Clock, Users } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function RostersPage() {
  return (
    <ModulePageShell
      title="Duty Rosters"
      description="Shift allocation grids, swap requests, and overtime tracking across clinical units."
      icon={CalendarDays}
      badge="Workforce Management"
      kpis={[
        { title: 'Shifts This Week', value: '420', trend: '98% coverage achieved', icon: CalendarDays, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Swap Requests', value: '6', trend: '3 awaiting approval', icon: Users, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
        { title: 'Overtime Hours', value: '48h', trend: 'Within policy threshold', icon: Clock, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
        { title: 'Coverage Gaps', value: '2', trend: 'Night shift ICU', icon: CalendarDays, bg: 'bg-rose-50', iconClassName: 'text-rose-600' },
      ]}
      panels={[
        { title: 'Roster Allocation Grid', description: 'Weekly shift matrix by ward and role.', placeholder: 'Duty allocations and shift roster calendar grid', span: 'wide' },
        { title: 'Swap & Leave Requests', description: 'Peer swaps, holiday roster, and approvals.', placeholder: 'Shift swap request and approval queue' },
        { title: 'On-Call Index', description: 'Escalation contacts and backup coverage.', placeholder: 'On-call roster and escalation contact directory' },
      ]}
    />
  );
}
