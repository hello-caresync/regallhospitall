'use client';

import { FlaskConical, Microscope, TestTube } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function LaboratoryPage() {
  return (
    <ModulePageShell
      title="Laboratory"
      description="Pathology diagnostic tracking console, sample processing queues, and critical result alerts."
      icon={FlaskConical}
      badge="Clinical Services"
      kpis={[
        { title: 'Samples In Queue', value: '126', trend: '18 stat orders flagged', icon: TestTube, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Avg TAT', value: '2.4h', trend: '78% within SLA', icon: FlaskConical, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
        { title: 'Critical Results', value: '5', trend: 'Physician ack pending', icon: Microscope, bg: 'bg-rose-50', iconClassName: 'text-rose-600' },
        { title: 'Analyzers Online', value: '11/12', trend: '1 maintenance window', icon: FlaskConical, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
      ]}
      panels={[
        { title: 'Diagnostic Tracking Console', description: 'Order intake through validation and release.', placeholder: 'Pathology diagnostic tracking console with sample lifecycle', span: 'wide' },
        { title: 'Specimen Processing Lanes', description: 'Collection, centrifuge, and analyzer routing.', placeholder: 'Sample processing queue and batch assignment grid' },
        { title: 'Pathologist Approval Queue', description: 'Result sign-off and amended report audit.', placeholder: 'Pathologist review and critical value escalation board' },
      ]}
    />
  );
}
