'use client';

import { Eye, Lock, ShieldCheck } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function SecurityPage() {
  return (
    <ModulePageShell
      title="Security & Audit"
      description="System audit history logs, access control reviews, and immutable compliance trails."
      icon={ShieldCheck}
      badge="Administration"
      kpis={[
        { title: 'Audit Events Today', value: '1,842', trend: 'Immutable ledger synced', icon: ShieldCheck, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Failed Logins', value: '7', trend: '3 IP blocks applied', icon: Lock, bg: 'bg-rose-50', iconClassName: 'text-rose-600' },
        { title: 'Policy Violations', value: '2', trend: 'Under investigation', icon: Eye, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
        { title: 'RBAC Reviews Due', value: '4', trend: 'Quarterly cycle active', icon: ShieldCheck, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
      ]}
      panels={[
        { title: 'Audit History Log', description: 'User actions, data changes, and system events.', placeholder: 'System audit history logs with immutable event spine', span: 'wide' },
        { title: 'Access Control Review', description: 'Role assignments, privilege escalations, and revocations.', placeholder: 'RBAC review queue and privilege escalation audit board' },
        { title: 'Compliance Exports', description: 'Regulatory bundles, retention policies, and seals.', placeholder: 'Compliance export pipeline and retention policy console' },
      ]}
    />
  );
}
