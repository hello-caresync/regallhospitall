'use client';

import { CalendarOff, ClipboardCheck, Fingerprint } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function AttendancePage() {
  return (
    <ModulePageShell
      title="Attendance & Leave"
      description="Clock-in logs, leave balances, absence monitoring, and biometric sync status."
      icon={ClipboardCheck}
      badge="Workforce Management"
      kpis={[
        { title: 'Present Today', value: '612', trend: '94.2% attendance rate', icon: ClipboardCheck, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
        { title: 'Late Arrivals', value: '14', trend: 'Flagged for review', icon: Fingerprint, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
        { title: 'Leave Requests', value: '9', trend: '4 pending manager ack', icon: CalendarOff, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Biometric Sync', value: 'Live', trend: 'All terminals online', icon: Fingerprint, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
      ]}
      panels={[
        { title: 'Attendance Terminal Log', description: 'Clock-in/out events and geofence validation.', placeholder: 'Attendance sheets and biometric sync event stream', span: 'wide' },
        { title: 'Leave Management Files', description: 'Accrual balances, approvals, and encashment.', placeholder: 'Leave files, balance ledger, and approval workflow' },
        { title: 'Absence Pattern Monitor', description: 'Repeat late flags and policy exception audit.', placeholder: 'Absence pattern analysis and exception review board' },
      ]}
    />
  );
}
