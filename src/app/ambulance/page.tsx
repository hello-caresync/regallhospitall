'use client';

import { Ambulance, MapPin, Radio } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function AmbulancePage() {
  return (
    <ModulePageShell
      title="Ambulance Management"
      description="Fleet vehicle logs, dispatch routing, and emergency response telemetry."
      icon={Ambulance}
      badge="Facility Management"
      kpis={[
        { title: 'Fleet Available', value: '8/10', trend: '2 in maintenance', icon: Ambulance, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Active Dispatches', value: '3', trend: '1 critical inbound', icon: Radio, bg: 'bg-rose-50', iconClassName: 'text-rose-600' },
        { title: 'Avg Response', value: '7.2m', trend: 'Within city SLA', icon: MapPin, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
        { title: 'Trips Today', value: '24', trend: '6 inter-facility transfers', icon: Ambulance, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
      ]}
      panels={[
        { title: 'Dispatch Control Board', description: 'Live GPS routing and crew assignment.', placeholder: 'Ambulance dispatch routing and crew assignment console', span: 'wide' },
        { title: 'Vehicle Maintenance Log', description: 'Fuel, service intervals, and equipment checks.', placeholder: 'Vehicle logs, fuel records, and maintenance schedule grid' },
        { title: 'Trip & Handoff Registry', description: 'Patient pickup, ER handoff, and billing capture.', placeholder: 'Trip registry with ER handoff and billing linkage panel' },
      ]}
    />
  );
}
