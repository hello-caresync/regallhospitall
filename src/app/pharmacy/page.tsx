'use client';

import { AlertTriangle, Pill, ShoppingBag } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function PharmacyPage() {
  return (
    <ModulePageShell
      title="Pharmacy"
      description="Prescription dispensing queues, interaction checks, and low-stock replenishment logs."
      icon={Pill}
      badge="Clinical Services"
      kpis={[
        { title: 'Rx Queue', value: '89', trend: '14 stat orders', icon: Pill, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Dispensed Today', value: '1,140', trend: '₹88,320 revenue logged', icon: ShoppingBag, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
        { title: 'Low-Stock SKUs', value: '23', trend: '8 below reorder point', icon: AlertTriangle, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
        { title: 'Interaction Flags', value: '4', trend: 'Pharmacist review required', icon: Pill, bg: 'bg-rose-50', iconClassName: 'text-rose-600' },
      ]}
      panels={[
        { title: 'Dispensing Queue', description: 'Verification, labeling, and checkout counter flow.', placeholder: 'Prescription dispensing queues with priority lanes', span: 'wide' },
        { title: 'Low-Stock Monitor', description: 'Formulary expiry watch and replenishment triggers.', placeholder: 'Low-stock logs and auto-reorder suggestion grid' },
        { title: 'Ward Batch Dispatch', description: 'IPD batch preparation and narcotics vault audit.', placeholder: 'Ward stock dispatch and controlled substance ledger' },
      ]}
    />
  );
}
