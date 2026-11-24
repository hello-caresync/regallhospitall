'use client';

import { BarChart3, LineChart, PieChart } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function ReportsPage() {
  return (
    <ModulePageShell
      title="Reports & Analytics"
      description="Executive analytics reports, operational KPI dashboards, and scheduled export pipelines."
      icon={BarChart3}
      badge="Administration"
      kpis={[
        { title: 'Reports Generated', value: '128', trend: 'MTD across all modules', icon: BarChart3, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Scheduled Jobs', value: '24', trend: 'All runs successful', icon: LineChart, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
        { title: 'Custom Dashboards', value: '12', trend: '4 shared with leadership', icon: PieChart, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
        { title: 'Export Queue', value: '3', trend: 'PDF and CSV pending', icon: BarChart3, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
      ]}
      panels={[
        { title: 'Analytics Report Library', description: 'Clinical, financial, and operational report catalog.', placeholder: 'Analytics reports library with filter and export controls', span: 'wide' },
        { title: 'Executive KPI Dashboards', description: 'Configurable widgets and drill-down views.', placeholder: 'Executive KPI dashboard builder and widget grid' },
        { title: 'Scheduled Export Pipeline', description: 'Email delivery, SFTP drops, and audit stamping.', placeholder: 'Scheduled report export and delivery status stream' },
      ]}
    />
  );
}
