import { OFFICIAL_REGAL_DOCTORS, OFFICIAL_REGAL_DEPARTMENTS, type RegalDoctorProfile } from '@/src/lib/regalDoctorsRoster';

export interface DoctorDirectoryItem {
  name: string;
  department: string;
  specialization?: string;
  experience: string;
  qualification: string;
  timings?: string;
  email?: string;
  fee: number;
}

export const HOSPITAL_DOCTORS: DoctorDirectoryItem[] = OFFICIAL_REGAL_DOCTORS.map((d) => ({
  name: d.name,
  department: d.department,
  specialization: d.specialization,
  experience: d.experience,
  qualification: d.qualification,
  timings: d.timings,
  email: d.email,
  fee: d.fee,
}));

export const HOSPITAL_DEPARTMENTS = OFFICIAL_REGAL_DEPARTMENTS;

export const DEFAULT_HOSPITAL_DEPARTMENT = HOSPITAL_DEPARTMENTS.includes('General Medicine')
  ? 'General Medicine'
  : HOSPITAL_DEPARTMENTS[0];

export function directoryDoctorId(name: string): string {
  const match = OFFICIAL_REGAL_DOCTORS.find((d) => d.name.toLowerCase() === name.toLowerCase());
  if (match) return match.id;
  const slug = name
    .replace(/^dr\.?\s*/i, '')
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-|-$/g, '')
    .toUpperCase();
  return `RH-${slug || 'DOCTOR'}`;
}

export function normalizeClinicianName(value: string): string {
  return String(value ?? '')
    .toLowerCase()
    .replace(/^dr\.?\s*/i, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}
