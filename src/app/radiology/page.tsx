'use client';

import { Binary, Monitor, ScanLine } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function RadiologyPage() {
  return (
    <ModulePageShell
      title="Radiology"
      description="Imaging modality worklists, scan pipelines, and report distribution tracking."
      icon={Binary}
      badge="Clinical Services"
      kpis={[
        { title: 'Scans Scheduled', value: '64', trend: '12 emergency priority', icon: ScanLine, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Modalities Active', value: '5', trend: 'MRI slot at 92% load', icon: Monitor, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
        { title: 'Reports Pending', value: '11', trend: '3 awaiting sign-off', icon: Binary, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
        { title: 'PACS Sync', value: 'Live', trend: 'All nodes connected', icon: ScanLine, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
      ]}
      panels={[
        { title: 'Modality Worklist', description: 'CT, MRI, ultrasound, and X-ray session queues.', placeholder: 'Imaging modality worklists with slot and technologist assignment', span: 'wide' },
        { title: 'Scan Pipeline Monitor', description: 'Acquisition, reconstruction, and archive stages.', placeholder: 'Scan pipeline status and contrast protocol log' },
        { title: 'Report Release Desk', description: 'Radiologist sign-off and critical finding alerts.', placeholder: 'Report distribution and physician notification stream' },
      ]}
    />
  );
}
