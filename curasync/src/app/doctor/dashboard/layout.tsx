import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Regal HMS | Doctor Clinical Workspace',
  description: 'Confidential Doctor Queue & OPD Encounter Hub',
};

export default function DoctorDashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans antialiased">
      {children}
    </div>
  );
}
