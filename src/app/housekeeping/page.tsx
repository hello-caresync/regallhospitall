'use client';

import { Brush, Sparkles, Timer } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function HousekeepingPage() {
  return (
    <ModulePageShell
      title="Housekeeping"
      description="Cleaning grids, room turnover tracking, and infection-control compliance monitoring."
      icon={Brush}
      badge="Facility Management"
      kpis={[
        { title: 'Rooms In Turnover', value: '11', trend: 'Avg 28 mins per room', icon: Timer, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Tasks Open', value: '34', trend: 'Priority wards flagged', icon: Brush, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
        { title: 'Compliance Score', value: '96%', trend: 'Last audit passed', icon: Sparkles, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
        { title: 'Staff On Floor', value: '22', trend: 'All zones covered', icon: Brush, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
      ]}
      panels={[
        { title: 'Cleaning Grid Console', description: 'Zone assignments, checklists, and sign-off status.', placeholder: 'Cleaning grids with ward zone assignment and completion tracking', span: 'wide' },
        { title: 'Room Turnover Tracker', description: 'Discharge-to-ready bed preparation pipeline.', placeholder: 'Room turnover status and housekeeping release board' },
        { title: 'Infection Control Log', description: 'Terminal clean, isolation protocols, and audits.', placeholder: 'Infection-control compliance and terminal clean audit log' },
      ]}
    />
  );
}
