'use client';

import { AlertTriangle, Package, Warehouse } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function InventoryPage() {
  return (
    <ModulePageShell
      title="Inventory & Warehouse"
      description="Central warehouse stock analytics, expiry watch, and replenishment orchestration."
      icon={Package}
      badge="Business Operations"
      kpis={[
        { title: 'SKUs Tracked', value: '4,820', trend: 'Across 3 warehouses', icon: Package, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Below Reorder', value: '31', trend: 'Auto-PO drafts ready', icon: AlertTriangle, bg: 'bg-amber-50', iconClassName: 'text-amber-600' },
        { title: 'Expiry Alerts', value: '17', trend: 'Next 30-day window', icon: Warehouse, bg: 'bg-rose-50', iconClassName: 'text-rose-600' },
        { title: 'Stock Accuracy', value: '98.4%', trend: 'Last audit 3 days ago', icon: Package, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
      ]}
      panels={[
        { title: 'Stock Analytics Matrix', description: 'On-hand, reserved, and in-transit balances.', placeholder: 'Central warehouse inventory stock analytics dashboard', span: 'wide' },
        { title: 'Expiry Watch Console', description: 'FEFO routing and quarantine disposition.', placeholder: 'Expiry watch and batch recall tracking grid' },
        { title: 'Replenishment Planner', description: 'Demand forecast and reorder point tuning.', placeholder: 'Replenishment suggestion and purchase requisition queue' },
      ]}
    />
  );
}
