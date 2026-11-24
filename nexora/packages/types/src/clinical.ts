import type { NexoraModule } from './common';

/** Structured clinical encounter model for the Doctor app EMR layer */
export interface ClinicalEncounter {
  encounterId: string;
  patientId: string;
  patientName: string;
  chiefComplaint: string;
  attendingPhysicianId: string;
  department: string;
  status: 'active' | 'pending_review' | 'closed';
  openedAt: string;
  originatingModule: NexoraModule;
}

export interface ClinicalVitalsSnapshot {
  encounterId: string;
  bloodPressure: string;
  heartRate: number;
  temperatureC: number;
  recordedAt: string;
}

export type EncounterStatus = ClinicalEncounter['status'];
