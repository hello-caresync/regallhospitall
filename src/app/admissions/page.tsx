'use client';

import { Bed, DoorOpen, LayoutGrid } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function AdmissionsPage() {
  return (
    <ModulePageShell
      title="Admission Management"
      description="IPD admission allocation, room and bed matrix layout, and intake authorization workflows."
      icon={Bed}
      badge="Core Operations"
      kpis={[
        { title: 'Active Admissions', value: '24', trend: '12 OPD / 12 trauma intake', icon: DoorOpen, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
        { title: 'Beds Available', value: '16', trend: '84.2% occupancy load', icon: Bed, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
        { title: 'Pending Allocation', value: '7', trend: '3 awaiting pre-auth', icon: LayoutGrid, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
        { title: 'Wards Online', value: '8', trend: 'All units reporting', icon: LayoutGrid, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
      ]}
      panels={[
        { title: 'Bed Matrix Layout', description: 'Real-time ward census and bed status map.', placeholder: 'Room and bed allocation matrix with drag-assign controls', span: 'wide' },
        { title: 'Admission Intake Queue', description: 'Authorization and deposit verification.', placeholder: 'Pending admission authorization ledger' },
        { title: 'Care Team Assignment', description: 'Attending physician and nursing unit routing.', placeholder: 'Team assignment and handoff panel' },
      ]}
    />
  );
}
