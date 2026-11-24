'use client';

import { Database, Settings, SlidersHorizontal } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function AdminSettingsPage() {
  return (
    <ModulePageShell
      title="System Administration"
      description="Configuration panels, integration settings, backup controls, and IT security policies."
      icon={Settings}
      badge="Administration"
      kpis={[
        { title: 'Active Integrations', value: '18', trend: 'All endpoints healthy', icon: Database, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Config Changes', value: '5', trend: 'Pending approval queue', icon: SlidersHorizontal, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
        { title: 'Last Backup', value: '2h ago', trend: 'Verified restore point', icon: Database, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
        { title: 'Security Policies', value: '24', trend: 'All enforced', icon: Settings, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
      ]}
      panels={[
        { title: 'Configuration Panels', description: 'Hospital profile, modules, and feature toggles.', placeholder: 'System configuration panels and module enablement controls', span: 'wide' },
        { title: 'Integration Sandbox', description: 'API keys, webhooks, and HL7/FHIR bridge testing.', placeholder: 'Integration settings, API sandbox, and webhook monitor' },
        { title: 'Backup & Recovery', description: 'Snapshot schedules, restore drills, and retention.', placeholder: 'Backup controls, restore drill log, and retention policy panel' },
      ]}
    />
  );
}
