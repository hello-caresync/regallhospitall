'use client';

import { Package, ShoppingCart, Truck } from 'lucide-react';

import { ModulePageShell } from '@/src/components/modules/ModulePageShell';

export default function ProcurementPage() {
  return (
    <ModulePageShell
      title="Procurement"
      description="Purchase order pipelines, vendor tracking streams, and goods receipt validation."
      icon={ShoppingCart}
      badge="Business Operations"
      kpis={[
        { title: 'Open POs', value: '38', trend: '12 awaiting GRN', icon: ShoppingCart, bg: 'bg-cyan-50', iconClassName: 'text-cyan-600' },
        { title: 'Active RFQs', value: '7', trend: '3 closing this week', icon: Package, bg: 'bg-indigo-50', iconClassName: 'text-indigo-600' },
        { title: 'In Transit', value: '14', trend: 'ETA within 48 hours', icon: Truck, bg: 'bg-emerald-50', iconClassName: 'text-emerald-600' },
        { title: 'Vendor SLA Breach', value: '2', trend: 'Escalated to supply chain', icon: ShoppingCart, bg: 'bg-rose-50', iconClassName: 'text-rose-600' },
      ]}
      panels={[
        { title: 'Purchase Order Stream', description: 'PO creation, approval, and dispatch tracking.', placeholder: 'Purchase orders and vendor tracking streams', span: 'wide' },
        { title: 'Vendor Comparison Matrix', description: 'RFQ responses, pricing, and award decisions.', placeholder: 'Vendor bid comparison and award recommendation grid' },
        { title: 'GRN Validation Desk', description: 'Three-way match and receipt discrepancy log.', placeholder: 'Goods receipt validation and exception handling panel' },
      ]}
    />
  );
}
