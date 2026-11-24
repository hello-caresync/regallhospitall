'use client';

import { Building2, Layers, Tag } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function AssetsPage() {
  return (
    <ModulePageShell
      title="Asset Management"
      description="Capital asset records, depreciation schedules, and transfer/disposal audit trails."
      icon={Layers}
      badge="Facility Management"
      kpis={[
        { title: 'Total Assets', value: '2,410', trend: 'Across all facilities', icon: Layers, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Assigned Units', value: '1,892', trend: '78% utilization rate', icon: Tag, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
        { title: 'Pending Transfers', value: '6', trend: 'Awaiting finance ack', icon: Building2, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
        { title: 'Disposals QTD', value: '11', trend: 'Board-approved write-offs', icon: Layers, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
      ]}
      panels={[
        { title: 'Asset Records Registry', description: 'Tagging, location, custodian, and book value.', placeholder: 'Asset records registry with depreciation and custodian mapping', span: 'wide' },
        { title: 'Transfer & Disposal Log', description: 'Movement authorization and audit stamping.', placeholder: 'Asset transfer, disposal, and write-off approval stream' },
        { title: 'Depreciation Engine', description: 'Schedule runs, impairments, and GL posting preview.', placeholder: 'Depreciation schedule and GL integration preview panel' },
      ]}
    />
  );
}
