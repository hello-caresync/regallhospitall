'use client';

import { BadgeCheck, UserCog, Users2 } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function EmployeesPage() {
  return (
    <ModulePageShell
      title="Employee Management"
      description="Staff registries, credential tracking, and organizational hierarchy management."
      icon={Users2}
      badge="Workforce Management"
      kpis={[
        { title: 'Total Staff', value: '842', trend: 'Across 18 departments', icon: Users2, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'On Duty Now', value: '62', trend: '12 doctors / 50 nursing', icon: BadgeCheck, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
        { title: 'Licenses Expiring', value: '8', trend: 'Within 60 days', icon: UserCog, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
        { title: 'Open Positions', value: '14', trend: '6 clinical / 8 admin', icon: Users2, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
      ]}
      panels={[
        { title: 'Staff Registry', description: 'Employee profiles, contracts, and compliance docs.', placeholder: 'Staff registries with credential and license tracking', span: 'wide' },
        { title: 'Organizational Chart', description: 'Department hierarchy and reporting lines.', placeholder: 'Departmental breakdown and headcount matrix' },
        { title: 'Onboarding Pipeline', description: 'New hire provisioning and access requests.', placeholder: 'Employee onboarding and provisioning workflow queue' },
      ]}
    />
  );
}
