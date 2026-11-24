'use client';

import { AlertTriangle, Wrench, Zap } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function BiomedicalPage() {
  return (
    <ModulePageShell
      title="Biomedical Equipment"
      description="Equipment maintenance schedules, calibration logs, and AMC contract tracking."
      icon={Wrench}
      badge="Facility Management"
      kpis={[
        { title: 'Assets Under AMC', value: '186', trend: '12 contracts renewing', icon: Wrench, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Maintenance Due', value: '14', trend: 'Next 7-day window', icon: AlertTriangle, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
        { title: 'Critical Down', value: '2', trend: 'Ventilator bay service hold', icon: Zap, bg: 'bg-rose-50', iconClassName: 'text-rose-600' },
        { title: 'Calibration Current', value: '97%', trend: 'Audit-ready status', icon: Wrench, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
      ]}
      panels={[
        { title: 'Maintenance Schedule Board', description: 'Preventive, corrective, and breakdown tickets.', placeholder: 'Equipment maintenance schedules and work order queue', span: 'wide' },
        { title: 'Calibration Registry', description: 'Certification expiry and compliance documentation.', placeholder: 'Calibration logs and certification expiry tracker' },
        { title: 'AMC Contract Ledger', description: 'Vendor SLAs, response times, and renewal alerts.', placeholder: 'AMC contract registry and vendor SLA monitor' },
      ]}
    />
  );
}
