'use client';

import { useEffect, useMemo, useState } from 'react';
import { Stethoscope } from 'lucide-react';

import { createServiceContext, verifyActorSession } from '@nexora/auth';
import { AppShell } from '@nexora/components';
import { DEFAULT_TENANT_ID } from '@nexora/shared';
import type { ClinicalEncounter } from '@nexora/types/clinical';
import { Badge } from '@nexora/ui/badge';
import { Button } from '@nexora/ui/button';
import { Table, TableBody, TableHead, Th, Tr, Td } from '@nexora/ui/table';

const SEED_ENCOUNTER: ClinicalEncounter = {
  encounterId: 'ENC-2026-00482',
  patientId: 'PAT-11829',
  patientName: 'Ananya Deshmukh',
  chiefComplaint: 'Persistent cough · 5 days',
  attendingPhysicianId: 'DOC-0041',
  department: 'General Medicine',
  status: 'active',
  openedAt: new Date().toISOString(),
  originatingModule: 'emr',
};

export default function DoctorHomePage() {
  const [verified, setVerified] = useState<boolean | null>(null);
  const [encounter] = useState<ClinicalEncounter>(SEED_ENCOUNTER);

  const serviceContext = useMemo(
    () =>
      createServiceContext({
        actorUserId: 'USR-DOC-0041',
        tenantId: DEFAULT_TENANT_ID,
        sourceApp: 'doctor',
      }),
    [],
  );

  useEffect(() => {
    let cancelled = false;

    verifyActorSession(serviceContext).then((result) => {
      if (!cancelled) setVerified(result.ok);
    });

    return () => {
      cancelled = true;
    };
  }, [serviceContext]);

  return (
    <AppShell
      title="Clinical EMR Portal"
      subtitle="Doctor · Phase 2 Monorepo"
      badge="EMR v2.0"
      headerAction={
        <Button variant="secondary" onClick={() => window.location.reload()}>
          Refresh Session
        </Button>
      }
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={verified ? 'success' : verified === false ? 'danger' : 'neutral'}>
            {verified === null
              ? 'Verifying…'
              : verified
                ? 'Session verified via @nexora/auth'
                : 'Session check failed'}
          </Badge>
          <Badge tone="neutral">@nexora/types/clinical</Badge>
          <Badge tone="neutral">@nexora/ui/button</Badge>
        </div>

        <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
          This page demonstrates clean workspace imports: Tailwind primitives from{' '}
          <code className="text-xs">@nexora/ui</code>, actor verification from{' '}
          <code className="text-xs">@nexora/auth</code>, and typed EMR models from{' '}
          <code className="text-xs">@nexora/types/clinical</code>.
        </p>

        <Table>
          <TableHead>
            <Tr>
              <Th>Field</Th>
              <Th>Value</Th>
              <Th>Status</Th>
            </Tr>
          </TableHead>
          <TableBody>
            <Tr striped>
              <Td>Encounter ID</Td>
              <Td mono>
                {encounter.encounterId}
              </Td>
              <Td>
                <Badge tone="success">{encounter.status}</Badge>
              </Td>
            </Tr>
            <Tr>
              <Td>Patient</Td>
              <Td mono>
                {encounter.patientName} ({encounter.patientId})
              </Td>
              <Td>
                <Badge tone="neutral">{encounter.department}</Badge>
              </Td>
            </Tr>
            <Tr striped>
              <Td>Chief complaint</Td>
              <Td>{encounter.chiefComplaint}</Td>
              <Td>
                <span className="inline-flex items-center gap-1 text-slate-600">
                  <Stethoscope className="h-3.5 w-3.5" />
                  {encounter.originatingModule}
                </span>
              </Td>
            </Tr>
          </TableBody>
        </Table>

        <Button variant="primary">Open Full Chart</Button>
      </div>
    </AppShell>
  );
}
