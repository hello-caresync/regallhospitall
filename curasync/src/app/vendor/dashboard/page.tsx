'use client';

import React from 'react';
import { VendorShell } from '@/components/vendor/VendorShell';
import VendorPortalDashboard from '@/src/app/vendor/portal/(shell)/dashboard/page';

export default function VendorDashboardPage() {
  return (
    <VendorShell>
      <VendorPortalDashboard />
    </VendorShell>
  );
}
