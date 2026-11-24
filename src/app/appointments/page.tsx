'use client';

import { Calendar, Clock, Users } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function AppointmentsPage() {
  return (
    <ModulePageShell
      title="Appointment Management"
      description="Appointment scheduling ledger, provider slot booking widgets, and walk-in coordination."
      icon={Calendar}
      badge="Core Operations"
      kpis={[
        { title: 'Booked Today', value: '342', trend: '48 open slots remaining', icon: Calendar, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Walk-ins Queued', value: '28', trend: 'Avg intake 6 mins', icon: Users, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
        { title: 'No-show Rate', value: '4.2%', trend: 'Down 1.1% vs last week', icon: Clock, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
        { title: 'Providers Active', value: '36', trend: '12 departments covered', icon: Users, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
      ]}
      panels={[
        { title: 'Scheduling Ledger', description: 'Unified calendar matrix across departments.', placeholder: 'Slot booking widgets and provider availability grid', span: 'wide' },
        { title: 'Walk-in Intake', description: 'Same-day registration and token assignment.', placeholder: 'Walk-in queue assignment console' },
        { title: 'Reminder Pipeline', description: 'SMS and notification dispatch status.', placeholder: 'Automated reminder delivery stream' },
      ]}
    />
  );
}
