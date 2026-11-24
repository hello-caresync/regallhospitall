import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Regal HMS | Patient Care Portal',
  description: 'Verified Patient Health Records, OPD Appointments & Diagnostics',
};

export default function PatientDashboardLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
