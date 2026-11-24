import { OFFICIAL_REGAL_DOCTORS, type RegalDoctorProfile } from '@/src/lib/regalDoctorsRoster';

export type RegalDoctor = {
  employeeId: string;
  name: string;
  department: string;
  specialization: string;
  qualification?: string;
  experience?: string;
  timings?: string;
  email?: string;
  fee: number;
  slots: string[];
};

const slots = {
  standard: ['09:00 AM', '11:00 AM', '02:00 PM', '04:30 PM'],
  late: ['09:30 AM', '11:30 AM', '02:30 PM', '05:00 PM'],
  short: ['10:00 AM', '12:00 PM', '03:00 PM'],
} as const;

export const REGAL_DOCTORS: RegalDoctor[] = OFFICIAL_REGAL_DOCTORS.map((d, index) => {
  const slotVariant = index % 3 === 0 ? slots.standard : index % 3 === 1 ? slots.late : slots.short;
  return {
    employeeId: d.id,
    name: d.name,
    department: d.department,
    specialization: d.specialization,
    qualification: d.qualification,
    experience: d.experience,
    timings: d.timings,
    email: d.email,
    fee: d.fee,
    slots: [...slotVariant],
  };
});

export const DEFAULT_REGAL_DOCTOR = REGAL_DOCTORS[0];

export const REGAL_DOCTORS_BY_DEPARTMENT = REGAL_DOCTORS.reduce<
  Record<string, RegalDoctor[]>
>((directory, doctor) => {
  (directory[doctor.department] ??= []).push(doctor);
  return directory;
}, {});

export function formatClinicianOption(doctor: RegalDoctor): string {
  return `${doctor.name} - ${doctor.specialization || doctor.department} (${doctor.experience})`;
}

export function findRegalDoctor(identifier: string): RegalDoctor | undefined {
  const normalized = identifier.trim().toLowerCase();
  return REGAL_DOCTORS.find(
    (doctor) =>
      doctor.employeeId.toLowerCase() === normalized ||
      doctor.name.toLowerCase() === normalized ||
      (doctor.email && doctor.email.toLowerCase() === normalized),
  );
}
