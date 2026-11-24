import { createClient } from '@supabase/supabase-js';
import { OFFICIAL_REGAL_DOCTORS, type RegalDoctorProfile } from './regalDoctorsRoster';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://anmhgtekjfiknvoxkbmv.supabase.co';
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFubWhndGVramZpa252b3hrYm12Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE4NTU0ODcsImV4cCI6MjA5NzQzMTQ4N30.yJ0QS2y-_FFAuGl36cv1HuPgEn_5ZMV06q7TgWt1t60';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export interface HospitalRecord {
  id: string;
  name: string;
  code: string;
  address?: string;
  state?: string;
  subdomain?: string;
  createdAt: string;
}

export interface HospitalStaffRecord {
  id: string;
  hospitalId: string;
  name: string;
  email: string;
  password?: string;
  passcode?: string;
  role: 'SUPER_ADMIN' | 'ADMIN' | 'DOCTOR' | 'NURSE' | 'RECEPTIONIST' | 'PHARMACIST' | 'STAFF' | 'VENDOR' | 'Admin' | 'Doctor' | 'Nurse' | 'Receptionist' | 'Pharmacist' | 'Staff' | 'Vendor';
  department: string;
  specialization?: string;
  qualification?: string;
  experience?: string;
  timings?: string;
  fee?: number;
  createdAt: string;
}

export interface ClinicalEncounterRecord {
  id: string;
  hospitalId: string;
  doctorId: string;
  doctorName?: string;
  patientId: string;
  patientName: string;
  diagnosis: string;
  prescription: Array<{ medicine: string; dosage: string; duration: string }>;
  clinicalNotes: string;
  vitals?: { bp?: string; pulse?: string; temp?: string; spo2?: string };
  createdAt: string;
}

// Default Seed Hospital Node
const SEED_HOSPITAL: HospitalRecord = {
  id: 'HOSP-01',
  name: 'Regal Multispeciality Hospital',
  code: 'HOSP-01',
  address: '144 Central Expressway, Sector 4',
  state: 'Karnataka',
  subdomain: 'regal',
  createdAt: '2026-09-01T10:00:00.000Z',
};

// Official Hospital Staff Roster: Lead Admin + 44 Clinicians + Support Staff
export const SEED_STAFF: HospitalStaffRecord[] = [
  {
    id: 'staff-admin-01',
    hospitalId: 'HOSP-01',
    name: 'Hospital Administrator',
    email: 'admin@regalhealth.io',
    password: 'admin123',
    passcode: 'admin123',
    role: 'Admin',
    department: 'Hospital Administration',
    specialization: 'Operations & Facility Management',
    qualification: 'MHA, MBA Healthcare',
    experience: '18 Years',
    timings: '24/7 Facility Command',
    createdAt: '2026-09-01T10:00:00.000Z',
  },
  ...OFFICIAL_REGAL_DOCTORS.map((d) => ({
    id: d.id,
    hospitalId: 'HOSP-01',
    name: d.name,
    email: d.email,
    password: d.passcode,
    passcode: d.passcode,
    role: 'Doctor' as const,
    department: d.department,
    specialization: d.specialization,
    qualification: d.qualification,
    experience: d.experience,
    timings: d.timings,
    fee: d.fee,
    createdAt: '2026-09-01T10:00:00.000Z',
  })),
  {
    id: 'nurse-priya-01',
    hospitalId: 'HOSP-01',
    name: 'Nurse Priya Nair',
    email: 'priya.nurse@regalhealth.io',
    password: 'staff123',
    passcode: 'staff123',
    role: 'Nurse',
    department: 'OPD Triage',
    specialization: 'Triage & Vital Assessments',
    qualification: 'B.Sc Nursing',
    experience: '8 Years',
    timings: 'Shift 1: 08:00 AM – 04:00 PM',
    createdAt: '2026-09-01T10:15:00.000Z',
  },
  {
    id: 'nurse-kavita-02',
    hospitalId: 'HOSP-01',
    name: 'Nurse Kavita S',
    email: 'kavita.nurse@regalhealth.io',
    password: 'staff123',
    passcode: 'staff123',
    role: 'Nurse',
    department: 'ICU Station',
    specialization: 'Critical Care Nursing',
    qualification: 'M.Sc Critical Care Nursing',
    experience: '11 Years',
    timings: 'Shift 2: 04:00 PM – 12:00 AM',
    createdAt: '2026-09-01T10:20:00.000Z',
  },
  {
    id: 'staff-reception-01',
    hospitalId: 'HOSP-01',
    name: 'Rahul Deshmukh',
    email: 'rahul.reception@regalhealth.io',
    password: 'staff123',
    passcode: 'staff123',
    role: 'Receptionist',
    department: 'Central Registration Desk',
    specialization: 'Patient Intake & Queue Tokens',
    qualification: 'B.Com, Hospital Desk Management',
    experience: '6 Years',
    timings: 'Monday to Saturday: 08:00 AM – 06:00 PM',
    createdAt: '2026-09-01T10:25:00.000Z',
  },
  {
    id: 'staff-pharma-01',
    hospitalId: 'HOSP-01',
    name: 'Deepa R',
    email: 'deepa.pharma@regalhealth.io',
    password: 'staff123',
    passcode: 'staff123',
    role: 'Pharmacist',
    department: 'Inpatient Pharmacy',
    specialization: 'Dispensing & Formulary Audits',
    qualification: 'B.Pharm, M.Pharm',
    experience: '9 Years',
    timings: 'Monday to Saturday: 09:00 AM – 09:00 PM',
    createdAt: '2026-09-01T10:30:00.000Z',
  },
];

const SEED_CLINICAL_RECORDS: ClinicalEncounterRecord[] = [];

const DUMMY_NAMES_LOWER = [
  'sunita patil',
  'ramesh kulkarni',
  'unknown male',
  'shalini murthy',
  'kishore kumar',
  'sanjay deshmukh',
  'nandini k',
  'farhan ali',
  'kamala bai',
  'vikas rao',
  'raghavan iyer',
  'vikram joshi',
  'meenakshi sundaram',
  'gopal krishna',
  'rajeev singhal',
];

function isDummyPatientOrCase(nameOrText: string): boolean {
  const lower = nameOrText.toLowerCase();
  return DUMMY_NAMES_LOWER.some((d) => lower.includes(d));
}

// Helper: Local Storage Sync Cache with legacy dummy purge
function getLocalCache<T>(key: string, defaultVal: T): T {
  if (typeof window === 'undefined') return defaultVal;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultVal;
    let parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      if (key === 'hospital_beds') {
        // Delete all old default pre-seeded beds
        parsed = parsed.filter((bed: any) => {
          if (!bed || typeof bed !== 'object') return false;
          const id = String(bed.id || '');
          if (
            id.startsWith('bed-icu-') ||
            id.startsWith('bed-gen-') ||
            id.startsWith('bed-dlx-') ||
            id.startsWith('bed-er-')
          ) {
            return false;
          }
          const pat = String(bed.patientName || '');
          if (isDummyPatientOrCase(pat)) return false;
          return true;
        });
      } else {
        // Purge legacy dummy / placeholder records
        parsed = parsed.filter((item: any) => {
          if (!item || typeof item !== 'object') return false;
          const id = String(item.id || '');
          const name = String(item.name || item.patientName || item.chiefComplaint || '');
          if (
            id.startsWith('pat-00') ||
            id.startsWith('tok-10') ||
            id.startsWith('tok-00') ||
            id.startsWith('enc-00') ||
            id.startsWith('inv-00') ||
            id.startsWith('emg-00')
          ) {
            return false;
          }
          if (isDummyPatientOrCase(name)) return false;
          return true;
        });
      }
      localStorage.setItem(key, JSON.stringify(parsed));
    }
    return (parsed as T) ?? defaultVal;
  } catch {
    return defaultVal;
  }
}

function setLocalCache<T>(key: string, val: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (err) {
    console.error(`Failed to write local cache for ${key}`, err);
  }
}

// 1. HOSPITALS API
export async function getHospitals(): Promise<HospitalRecord[]> {
  try {
    const { data, error } = await supabase
      .from('hospitals')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      const mapped: HospitalRecord[] = data.map((d: Record<string, unknown>) => ({
        id: String(d.id),
        name: String(d.name),
        code: String(d.code || d.hospital_code || d.id),
        address: String(d.address || ''),
        state: String(d.state || ''),
        subdomain: String(d.subdomain || ''),
        createdAt: String(d.created_at || new Date().toISOString()),
      }));
      setLocalCache('nexora_hospitals', mapped);
      return mapped;
    }
  } catch (err) {
    console.warn('Supabase hospitals query error, using local storage cache fallback', err);
  }

  // Fallback to regal_hospitals first
  try {
    if (typeof window !== 'undefined') {
      const rawRegal = localStorage.getItem('regal_hospitals');
      if (rawRegal) {
        const parsed = JSON.parse(rawRegal);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((h: any) => ({
            id: h.id,
            name: h.name,
            code: h.code || h.id,
            address: h.address,
            state: h.state,
            createdAt: h.createdAt || '24/9/2026',
          }));
        }
      }
    }
  } catch {
    // Ignore
  }

  // Fallback to localStorage
  const cached = getLocalCache<HospitalRecord[]>('nexora_hospitals', [SEED_HOSPITAL]);
  if (!cached || cached.length === 0) {
    setLocalCache('nexora_hospitals', [SEED_HOSPITAL]);
    return [SEED_HOSPITAL];
  }
  return cached;
}

export async function saveHospitalNode(node: {
  id: string;
  name: string;
  address: string;
  state: string;
  adminEmail: string;
  adminPassword: string;
}): Promise<HospitalRecord> {
  const newHospital: HospitalRecord = {
    id: node.id,
    name: node.name,
    code: node.id,
    address: node.address,
    state: node.state,
    subdomain: node.id.toLowerCase().replace(/[^a-z0-9]/g, ''),
    createdAt: new Date().toISOString(),
  };

  // 1. Attempt Supabase insert
  try {
    await supabase.from('hospitals').upsert({
      id: newHospital.id,
      name: newHospital.name,
      code: newHospital.code,
      hospital_code: newHospital.code,
      address: newHospital.address,
      state: newHospital.state,
      subdomain: newHospital.subdomain,
      created_at: newHospital.createdAt,
    });

    await supabase.from('hospital_users').upsert({
      hospital_id: newHospital.id,
      email: node.adminEmail,
      password_hash: node.adminPassword,
      raw_passcode: node.adminPassword,
      role: 'HOSPITAL_ADMIN',
      full_name: `${newHospital.name} Administrator`,
    });
  } catch (err) {
    console.warn('Supabase upsert warning, syncing with local cache fallback', err);
  }

  // 2. Mirror into LocalStorage Cache
  const currentHospitals = getLocalCache<HospitalRecord[]>('nexora_hospitals', [SEED_HOSPITAL]);
  const updatedHospitals = [
    newHospital,
    ...currentHospitals.filter((h) => h.id !== newHospital.id),
  ];
  setLocalCache('nexora_hospitals', updatedHospitals);

  // Mirror to regal_hospitals
  try {
    if (typeof window !== 'undefined') {
      const rawRegal = localStorage.getItem('regal_hospitals');
      const regalList = rawRegal ? JSON.parse(rawRegal) : [];
      const updatedRegal = [
        ...regalList.filter((h: any) => h.id !== newHospital.id),
        {
          id: newHospital.id,
          code: newHospital.code,
          name: newHospital.name,
          address: newHospital.address,
          state: newHospital.state,
          adminEmail: node.adminEmail,
          createdAt: '26/9/2026',
        },
      ];
      localStorage.setItem('regal_hospitals', JSON.stringify(updatedRegal));
    }
  } catch {
    // Ignore
  }

  // Mirror to regal_credentials
  try {
    if (typeof window !== 'undefined') {
      const rawCreds = localStorage.getItem('regal_credentials');
      const credList = rawCreds ? JSON.parse(rawCreds) : [];
      const updatedCreds = [
        ...credList.filter((c: any) => !(c.hospitalId === newHospital.id && c.email === node.adminEmail)),
        {
          id: `cred-${Date.now()}`,
          hospitalId: newHospital.id,
          name: `${newHospital.name} Lead Admin`,
          role: 'ADMIN',
          department: 'HOSPITAL ADMINISTRATION',
          email: node.adminEmail.toLowerCase().trim(),
          passcode: node.adminPassword,
          createdAt: '26/9/2026',
        },
      ];
      localStorage.setItem('regal_credentials', JSON.stringify(updatedCreds));
    }
  } catch {
    // Ignore
  }

  // Store admin credentials for authentication
  const currentUsers = getLocalCache<Array<{ hospitalId: string; email: string; password: string }>>(
    'hospital_users',
    []
  );
  currentUsers.push({
    hospitalId: newHospital.id,
    email: node.adminEmail.toLowerCase().trim(),
    password: node.adminPassword,
  });
  setLocalCache('hospital_users', currentUsers);

  // Also add initial Admin credential to staff roster
  const staffRoster = getLocalCache<HospitalStaffRecord[]>('hospital_credentials', SEED_STAFF);
  staffRoster.unshift({
    id: `admin-${Date.now()}`,
    hospitalId: newHospital.id,
    name: `${newHospital.name} Administrator`,
    email: node.adminEmail.toLowerCase().trim(),
    password: node.adminPassword,
    passcode: node.adminPassword,
    role: 'Admin',
    department: 'Hospital Administration',
    createdAt: new Date().toISOString(),
  });
  setLocalCache('hospital_credentials', staffRoster);

  return newHospital;
}

// 2. STAFF & DOCTOR CREDENTIALS API
export async function deleteStaffCredential(
  staffId: string,
  staffEmail: string,
  hospitalId: string = 'HOSP-01'
): Promise<{ success: boolean; message: string }> {
  const cleanEmail = staffEmail.trim().toLowerCase();

  // 1. Delete from Supabase hospital_staff
  try {
    await supabase
      .from('hospital_staff')
      .delete()
      .or(`id.eq.${staffId},email.ilike.${cleanEmail}`);
  } catch (err) {
    console.warn('Supabase delete hospital_staff error', err);
  }

  // 2. Delete from Supabase doctors
  try {
    await supabase
      .from('doctors')
      .delete()
      .or(`doctor_id.eq.${staffId},email.ilike.${cleanEmail}`);
  } catch (err) {
    console.warn('Supabase delete doctors error', err);
  }

  // 3. Delete from Supabase hospital_user_credentials
  try {
    await supabase
      .from('hospital_user_credentials')
      .delete()
      .or(`id.eq.${staffId},email.ilike.${cleanEmail}`);
  } catch (err) {
    console.warn('Supabase delete hospital_user_credentials error', err);
  }

  // 4. Delete from Supabase hospital_users
  try {
    await supabase
      .from('hospital_users')
      .delete()
      .or(`email.ilike.${cleanEmail}`);
  } catch (err) {
    console.warn('Supabase delete hospital_users error', err);
  }

  // 5. Update local storage caches and blacklist
  if (typeof window !== 'undefined') {
    try {
      // Add to deleted_staff_emails blacklist
      const rawDeleted = localStorage.getItem('deleted_staff_emails');
      const deletedEmails: string[] = rawDeleted ? JSON.parse(rawDeleted) : [];
      if (!deletedEmails.includes(cleanEmail)) {
        deletedEmails.push(cleanEmail);
        localStorage.setItem('deleted_staff_emails', JSON.stringify(deletedEmails));
      }

      // Filter out from hospital_credentials
      const rawHospCreds = localStorage.getItem('hospital_credentials');
      if (rawHospCreds) {
        const list = JSON.parse(rawHospCreds);
        const filtered = list.filter((s: any) => s.id !== staffId && s.email?.toLowerCase() !== cleanEmail);
        localStorage.setItem('hospital_credentials', JSON.stringify(filtered));
      }

      // Filter out from regal_credentials
      const rawRegal = localStorage.getItem('regal_credentials');
      if (rawRegal) {
        const list = JSON.parse(rawRegal);
        const filtered = list.filter((s: any) => s.id !== staffId && s.email?.toLowerCase() !== cleanEmail);
        localStorage.setItem('regal_credentials', JSON.stringify(filtered));
      }

      // Filter out from hospital_users
      const rawUsers = localStorage.getItem('hospital_users');
      if (rawUsers) {
        const list = JSON.parse(rawUsers);
        const filtered = list.filter((u: any) => u.email?.toLowerCase() !== cleanEmail);
        localStorage.setItem('hospital_users', JSON.stringify(filtered));
      }
    } catch {
      // Safe fallback
    }
  }

  return { success: true, message: `Successfully deleted staff credential ${staffEmail}` };
}

export async function getStaffRoster(hospitalId?: string): Promise<HospitalStaffRecord[]> {
  let result: HospitalStaffRecord[] = [];

  // Read deleted credentials blacklist so deleted staff never resurrect
  let deletedSet = new Set<string>();
  if (typeof window !== 'undefined') {
    try {
      const rawDeleted = localStorage.getItem('deleted_staff_emails');
      if (rawDeleted) {
        const parsed = JSON.parse(rawDeleted);
        if (Array.isArray(parsed)) {
          deletedSet = new Set(parsed.map((e: string) => String(e).toLowerCase().trim()));
        }
      }
    } catch {
      // Ignore
    }
  }

  try {
    let query = supabase.from('hospital_staff').select('*');
    if (hospitalId) {
      query = query.eq('hospital_id', hospitalId);
    }
    const { data, error } = await query;
    if (!error && data) {
      result = data
        .filter((d: any) => !deletedSet.has(String(d.email || '').toLowerCase().trim()))
        .map((d: Record<string, unknown>) => ({
          id: String(d.id),
          hospitalId: String(d.hospital_id),
          name: String(d.name || d.full_name || 'Staff Member'),
          email: String(d.email),
          role: d.role as HospitalStaffRecord['role'],
          department: String(d.department || 'General'),
          specialization: d.specialization ? String(d.specialization) : undefined,
          qualification: d.qualification ? String(d.qualification) : undefined,
          experience: d.experience ? String(d.experience) : undefined,
          timings: d.timings ? String(d.timings) : undefined,
          passcode: String(d.raw_passcode || d.passcode_key || d.passcode || d.password || '••••••••'),
          password: String(d.raw_passcode || d.passcode_key || d.passcode || d.password || ''),
          createdAt: String(d.created_at || new Date().toISOString()),
        }));
    }
  } catch (err) {
    console.warn('Supabase staff roster error, using local storage fallback', err);
  }

  // If local storage has regal_credentials with custom additions, read them
  try {
    if (typeof window !== 'undefined') {
      const rawRegal = localStorage.getItem('regal_credentials');
      if (rawRegal) {
        const parsed = JSON.parse(rawRegal);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const cachedMapped: HospitalStaffRecord[] = parsed
            .filter((p: any) => !deletedSet.has(String(p.email || '').toLowerCase().trim()))
            .map((p: any) => ({
              id: p.id,
              hospitalId: p.hospitalId || 'HOSP-01',
              name: p.name,
              email: p.email,
              role: (p.role === 'DOCTOR' ? 'Doctor' : p.role === 'ADMIN' ? 'Admin' : p.role === 'NURSE' ? 'Nurse' : p.role) as any,
              department: p.department || 'General',
              specialization: p.specialization,
              qualification: p.qualification,
              experience: p.experience,
              timings: p.timings,
              passcode: p.passcode || p.password,
              password: p.passcode || p.password,
              createdAt: p.createdAt || '2026-09-01T10:00:00.000Z',
            }));
          if (result.length === 0) {
            result = cachedMapped;
          }
        }
      }
    }
  } catch {
    // Ignore
  }

  // Always ensure official baseline staff from SEED_STAFF are present EXCEPT if explicitly deleted
  const existingEmails = new Set(result.map((s) => s.email.toLowerCase()));
  for (const staff of SEED_STAFF) {
    const staffEmailLower = staff.email.toLowerCase();
    if (!existingEmails.has(staffEmailLower) && !deletedSet.has(staffEmailLower)) {
      result.push(staff);
      existingEmails.add(staffEmailLower);
    }
  }

  // Update local storage so stale cache is upgraded
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('regal_credentials', JSON.stringify(result));
      localStorage.setItem('hospital_credentials', JSON.stringify(result));
    } catch {
      // Ignore
    }
  }

  return hospitalId ? result.filter((s) => s.hospitalId === hospitalId) : result;
}

export async function provisionStaff(staff: {
  hospitalId: string;
  name: string;
  email: string;
  password: string;
  role: HospitalStaffRecord['role'];
  department: string;
  specialization?: string;
  qualification?: string;
  experience?: string;
}): Promise<HospitalStaffRecord> {
  const cleanEmail = staff.email.toLowerCase().trim();
  const staffId = `staff-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const doctorUuid = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `00000000-0000-4000-a000-${Math.floor(Date.now() % 1000000000000).toString().padStart(12, '0')}`;

  const newStaff: HospitalStaffRecord = {
    id: staffId,
    hospitalId: staff.hospitalId,
    name: staff.name,
    email: cleanEmail,
    password: staff.password,
    passcode: staff.password,
    role: staff.role,
    department: staff.department,
    specialization: staff.specialization,
    qualification: staff.qualification,
    experience: staff.experience,
    createdAt: new Date().toISOString(),
  };

  // Remove from deleted_staff_emails if re-provisioning
  if (typeof window !== 'undefined') {
    try {
      const rawDeleted = localStorage.getItem('deleted_staff_emails');
      if (rawDeleted) {
        const deletedEmails: string[] = JSON.parse(rawDeleted);
        const filtered = deletedEmails.filter((e) => e.toLowerCase() !== cleanEmail);
        localStorage.setItem('deleted_staff_emails', JSON.stringify(filtered));
      }
    } catch {
      // Safe fallback
    }
  }

  // 1. Insert/Upsert into Supabase `hospital_staff` (Note: omitting experience because Postgres table doesn't have it)
  try {
    const { error: staffErr } = await supabase.from('hospital_staff').upsert({
      id: newStaff.id,
      hospital_id: newStaff.hospitalId,
      name: newStaff.name,
      full_name: newStaff.name,
      email: newStaff.email,
      password_hash: newStaff.password,
      raw_passcode: newStaff.password,
      passcode_key: newStaff.password,
      role: newStaff.role,
      department: newStaff.department,
      specialization: newStaff.specialization || null,
      qualification: newStaff.qualification || null,
      is_active: true,
      status: 'ACTIVE',
    });
    if (staffErr) {
      console.warn('Supabase hospital_staff insert error:', staffErr);
    }
  } catch (err) {
    console.warn('Supabase staff insert warning:', err);
  }

  // 2. If Doctor, insert into Supabase `doctors` table with all clinical columns
  if (staff.role === 'Doctor') {
    try {
      const { error: docErr } = await supabase.from('doctors').upsert({
        doctor_id: doctorUuid,
        full_name: newStaff.name,
        name: newStaff.name,
        doctor_name: newStaff.name,
        email: newStaff.email,
        specialization: newStaff.specialization || newStaff.department,
        department: newStaff.department,
        qualification: newStaff.qualification || 'MBBS, MD',
        experience: newStaff.experience || '5 Years',
        hospital_id: newStaff.hospitalId,
        hospital_code: newStaff.hospitalId,
        hospital_name: 'Regal Hospital',
        is_active: true,
        status: 'ACTIVE',
        fee: 500,
      });
      if (docErr) {
        console.warn('Supabase doctors insert error:', docErr);
      }
    } catch (err) {
      console.warn('Supabase doctor sync warning:', err);
    }
  }

  // 3. Insert into Supabase `hospital_user_credentials`
  try {
    const portalPath =
      staff.role === 'Doctor'
        ? '/doctor/dashboard'
        : staff.role === 'Vendor'
        ? '/vendor/portal/dashboard'
        : '/dashboard';

    await supabase.from('hospital_user_credentials').upsert({
      id: newStaff.id,
      hospital_id: newStaff.hospitalId,
      email: newStaff.email,
      passcode: newStaff.password,
      role: String(newStaff.role).toLowerCase(),
      full_name: newStaff.name,
      department: newStaff.department,
      specialization: newStaff.specialization || null,
      hospital_name: 'Regal Hospital',
      node_id: newStaff.hospitalId,
      portal_access: portalPath,
      is_active: true,
      status: 'active',
    });
  } catch (err) {
    console.warn('Supabase hospital_user_credentials insert warning:', err);
  }

  // 4. Update local cache
  const current = getLocalCache<HospitalStaffRecord[]>('hospital_credentials', SEED_STAFF);
  const updated = [newStaff, ...current.filter((s) => !(s.hospitalId === newStaff.hospitalId && s.email.toLowerCase() === cleanEmail))];
  setLocalCache('hospital_credentials', updated);

  // 5. Synchronize to regal_credentials (used by Super Admin Vault and Auth)
  try {
    if (typeof window !== 'undefined') {
      const rawRegal = localStorage.getItem('regal_credentials');
      const regalList = rawRegal ? JSON.parse(rawRegal) : [];
      const updatedRegal = [
        ...regalList.filter((r: any) => !(r.hospitalId === newStaff.hospitalId && r.email.toLowerCase() === cleanEmail)),
        {
          id: newStaff.id,
          hospitalId: newStaff.hospitalId,
          name: newStaff.name,
          role: String(newStaff.role).toUpperCase(),
          department: newStaff.department,
          specialization: newStaff.specialization,
          qualification: newStaff.qualification,
          experience: newStaff.experience,
          email: newStaff.email,
          passcode: newStaff.password,
          password: newStaff.password,
          createdAt: new Date().toLocaleDateString('en-GB'),
        },
      ];
      localStorage.setItem('regal_credentials', JSON.stringify(updatedRegal));
    }
  } catch {
    // Ignore
  }

  return newStaff;
}

// 3. CLINICAL RECORDS API (STRICT DOCTOR ISOLATION)
export async function getDoctorClinicalRecords(
  doctorId: string,
  hospitalId: string
): Promise<ClinicalEncounterRecord[]> {
  try {
    const { data, error } = await supabase
      .from('clinical_records')
      .select('*')
      .eq('doctor_id', doctorId)
      .eq('hospital_id', hospitalId)
      .order('created_at', { ascending: false });

    if (!error && data) {
      const mapped: ClinicalEncounterRecord[] = data.map((d: Record<string, unknown>) => ({
        id: String(d.id),
        hospitalId: String(d.hospital_id),
        doctorId: String(d.doctor_id),
        patientId: String(d.patient_id),
        patientName: String(d.patient_name),
        diagnosis: String(d.diagnosis),
        prescription: (d.prescription as ClinicalEncounterRecord['prescription']) || [],
        clinicalNotes: String(d.clinical_notes || ''),
        vitals: (d.vitals as ClinicalEncounterRecord['vitals']) || {},
        createdAt: String(d.created_at || new Date().toISOString()),
      }));
      return mapped;
    }
  } catch (err) {
    console.warn('Supabase clinical records query warning, using local cache fallback', err);
  }

  // Fallback with strict client-side filtering: WHERE doctor_id = doctorId AND hospital_id = hospitalId
  const cached = getLocalCache<ClinicalEncounterRecord[]>('clinical_records', SEED_CLINICAL_RECORDS);
  return cached.filter((r) => r.doctorId === doctorId && r.hospitalId === hospitalId);
}

export async function createClinicalRecord(record: {
  hospitalId: string;
  doctorId: string;
  doctorName?: string;
  patientId: string;
  patientName: string;
  diagnosis: string;
  prescription: Array<{ medicine: string; dosage: string; duration: string }>;
  clinicalNotes: string;
  vitals?: { bp?: string; pulse?: string; temp?: string; spo2?: string };
}): Promise<ClinicalEncounterRecord> {
  const newRecord: ClinicalEncounterRecord = {
    id: `enc-${Date.now()}`,
    hospitalId: record.hospitalId,
    doctorId: record.doctorId,
    doctorName: record.doctorName,
    patientId: record.patientId,
    patientName: record.patientName,
    diagnosis: record.diagnosis,
    prescription: record.prescription,
    clinicalNotes: record.clinicalNotes,
    vitals: record.vitals,
    createdAt: new Date().toISOString(),
  };

  try {
    await supabase.from('clinical_records').insert({
      id: newRecord.id,
      hospital_id: newRecord.hospitalId,
      doctor_id: newRecord.doctorId,
      patient_id: newRecord.patientId,
      patient_name: newRecord.patientName,
      diagnosis: newRecord.diagnosis,
      prescription: newRecord.prescription,
      clinical_notes: newRecord.clinicalNotes,
      vitals: newRecord.vitals,
    });
  } catch (err) {
    console.warn('Supabase clinical insert warning, using local cache fallback', err);
  }

  const current = getLocalCache<ClinicalEncounterRecord[]>('clinical_records', SEED_CLINICAL_RECORDS);
  setLocalCache('clinical_records', [newRecord, ...current]);

  return newRecord;
}

// 4. PATIENT DIRECTORY API
export interface PatientRecord {
  id: string;
  uhid: string;
  hospitalId: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  email?: string;
  bloodGroup: string;
  condition?: string;
  assignedDoctor?: string;
  status: 'Outpatient' | 'Admitted' | 'Discharged';
  address?: string;
  createdAt: string;
}

const SEED_PATIENTS: PatientRecord[] = [];

export async function getPatients(hospitalId: string = 'HOSP-01'): Promise<PatientRecord[]> {
  try {
    const { data, error } = await supabase
      .from('patients')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      const mapped: PatientRecord[] = data.map((d: Record<string, unknown>) => ({
        id: String(d.id),
        uhid: String(d.uhid || `RH-UHID-${d.id}`),
        hospitalId: String(d.hospital_id || hospitalId),
        name: String(d.full_name || d.name || 'Patient'),
        age: Number(d.age || 35),
        gender: (d.gender as PatientRecord['gender']) || 'Male',
        phone: String(d.phone || ''),
        email: d.email ? String(d.email) : undefined,
        bloodGroup: String(d.blood_group || 'B+'),
        condition: d.condition ? String(d.condition) : undefined,
        assignedDoctor: d.assigned_doctor ? String(d.assigned_doctor) : undefined,
        status: (d.status as PatientRecord['status']) || 'Outpatient',
        address: d.address ? String(d.address) : undefined,
        createdAt: String(d.created_at || new Date().toISOString()),
      }));
      setLocalCache('hospital_patients', mapped);
      return mapped;
    }
  } catch (err) {
    console.warn('Supabase patients query warning, fallback to cache', err);
  }

  const cached = getLocalCache<PatientRecord[]>('hospital_patients', SEED_PATIENTS);
  return cached;
}

export async function createPatient(patient: {
  hospitalId: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  email?: string;
  bloodGroup: string;
  condition?: string;
  assignedDoctor?: string;
  address?: string;
}): Promise<PatientRecord> {
  const uhidNumber = Math.floor(10000 + Math.random() * 90000);
  const newPatient: PatientRecord = {
    id: `pat-${Date.now()}`,
    uhid: `RH-UHID-${uhidNumber}`,
    hospitalId: patient.hospitalId,
    name: patient.name.trim(),
    age: patient.age,
    gender: patient.gender,
    phone: patient.phone.trim(),
    email: patient.email?.trim(),
    bloodGroup: patient.bloodGroup,
    condition: patient.condition?.trim(),
    assignedDoctor: patient.assignedDoctor?.trim(),
    status: 'Outpatient',
    address: patient.address?.trim(),
    createdAt: new Date().toISOString(),
  };

  try {
    await supabase.from('patients').insert({
      id: newPatient.id,
      hospital_id: newPatient.hospitalId,
      uhid: newPatient.uhid,
      full_name: newPatient.name,
      name: newPatient.name,
      age: newPatient.age,
      gender: newPatient.gender,
      phone: newPatient.phone,
      email: newPatient.email,
      blood_group: newPatient.bloodGroup,
      condition: newPatient.condition,
      assigned_doctor: newPatient.assignedDoctor,
      status: newPatient.status,
      address: newPatient.address,
    });
  } catch (err) {
    console.warn('Supabase patient insert warning, using cache', err);
  }

  const current = getLocalCache<PatientRecord[]>('hospital_patients', SEED_PATIENTS);
  setLocalCache('hospital_patients', [newPatient, ...current]);
  return newPatient;
}

// 5. SMARTQ OPD TOKENS API
export interface OpdTokenRecord {
  id: string;
  tokenNumber: string;
  hospitalId: string;
  patientName: string;
  uhid?: string;
  doctorName: string;
  department: string;
  priority: 'Normal' | 'Senior Citizen' | 'Emergency';
  status: 'WAITING' | 'IN_CONSULTATION' | 'COMPLETED' | 'CANCELLED';
  waitTimeMins: number;
  createdAt: string;
}

const SEED_OPD_TOKENS: OpdTokenRecord[] = [];

export async function getOpdTokens(hospitalId: string = 'HOSP-01'): Promise<OpdTokenRecord[]> {
  try {
    const { data, error } = await supabase
      .from('opd_tokens')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      const mapped: OpdTokenRecord[] = data.map((d: Record<string, unknown>) => ({
        id: String(d.id),
        tokenNumber: String(d.token_number || d.token || 'T-00'),
        hospitalId: String(d.hospital_id || hospitalId),
        patientName: String(d.patient_name || 'Walk-in Patient'),
        uhid: d.uhid ? String(d.uhid) : undefined,
        doctorName: String(d.doctor_name || 'Consultant'),
        department: String(d.department || 'General Medicine'),
        priority: (d.priority as OpdTokenRecord['priority']) || 'Normal',
        status: (d.status as OpdTokenRecord['status']) || 'WAITING',
        waitTimeMins: Number(d.wait_time_mins || 10),
        createdAt: String(d.created_at || new Date().toISOString()),
      }));
      
      const currentCache = getLocalCache<OpdTokenRecord[]>('opd_tokens', SEED_OPD_TOKENS);
      const merged = [...mapped];
      const mappedIds = new Set(mapped.map(m => m.id));
      for (const cached of currentCache) {
        if (!mappedIds.has(cached.id)) {
          merged.push(cached);
        }
      }
      
      setLocalCache('opd_tokens', merged);
      return merged;
    }
  } catch (err) {
    console.warn('Supabase opd_tokens query warning, fallback to cache', err);
  }

  return getLocalCache<OpdTokenRecord[]>('opd_tokens', SEED_OPD_TOKENS);
}

export async function createOpdToken(token: {
  hospitalId: string;
  patientName: string;
  doctorName: string;
  department: string;
  priority: 'Normal' | 'Senior Citizen' | 'Emergency';
  uhid?: string;
}): Promise<OpdTokenRecord> {
  const tokenNum = `T-${Math.floor(10 + Math.random() * 90)}`;
  const assignedUhid = token.uhid || `RH-UHID-${Math.floor(10000 + Math.random() * 90000)}`;
  const newToken: OpdTokenRecord = {
    id: `tok-${Date.now()}`,
    tokenNumber: tokenNum,
    hospitalId: token.hospitalId,
    patientName: token.patientName.trim(),
    uhid: assignedUhid,
    doctorName: token.doctorName,
    department: token.department,
    priority: token.priority,
    status: 'WAITING',
    waitTimeMins: 15,
    createdAt: new Date().toISOString(),
  };

  try {
    await supabase.from('opd_tokens').insert({
      id: newToken.id,
      token_number: newToken.tokenNumber,
      hospital_id: newToken.hospitalId,
      patient_name: newToken.patientName,
      uhid: newToken.uhid,
      doctor_name: newToken.doctorName,
      department: newToken.department,
      priority: newToken.priority,
      status: newToken.status,
      wait_time_mins: newToken.waitTimeMins,
    });
  } catch (err) {
    console.warn('Supabase token insert warning, using cache', err);
  }

  const current = getLocalCache<OpdTokenRecord[]>('opd_tokens', SEED_OPD_TOKENS);
  setLocalCache('opd_tokens', [newToken, ...current]);

  // Ensure walk-in patient is also stored in the Patients directory!
  try {
    const existingPatients = getLocalCache<PatientRecord[]>('hospital_patients', SEED_PATIENTS);
    const exists = existingPatients.some((p) => p.uhid === assignedUhid || p.name.toLowerCase() === token.patientName.toLowerCase());
    if (!exists) {
      const walkinPatient: PatientRecord = {
        id: `pat-walkin-${Date.now()}`,
        uhid: assignedUhid,
        hospitalId: token.hospitalId,
        name: token.patientName.replace(/\s*\(\d+[MF]\)/i, '').trim(),
        age: 35,
        gender: token.patientName.includes('F') ? 'Female' : 'Male',
        phone: '+91 98000 00000',
        bloodGroup: 'B+',
        condition: `OPD Walk-in (${token.department})`,
        assignedDoctor: token.doctorName,
        status: 'Outpatient',
        createdAt: new Date().toISOString(),
      };
      setLocalCache('hospital_patients', [walkinPatient, ...existingPatients]);
      try {
        await supabase.from('patients').insert({
          id: walkinPatient.id,
          uhid: walkinPatient.uhid,
          hospital_id: walkinPatient.hospitalId,
          full_name: walkinPatient.name,
          name: walkinPatient.name,
          phone: walkinPatient.phone,
          age: walkinPatient.age || 35,
          gender: walkinPatient.gender || 'Male',
          status: 'Outpatient',
          assigned_doctor: walkinPatient.assignedDoctor,
        });
      } catch {
        // Ignore background patient sync warning
      }
    }
  } catch {
    // Ignore
  }

  return newToken;
}

export async function updateOpdTokenStatus(
  tokenId: string,
  newStatus: OpdTokenRecord['status']
): Promise<void> {
  try {
    await supabase.from('opd_tokens').update({ status: newStatus }).eq('id', tokenId);
  } catch (err) {
    console.warn('Supabase opd token update warning', err);
  }

  const current = getLocalCache<OpdTokenRecord[]>('opd_tokens', SEED_OPD_TOKENS);
  const updated = current.map((t) => (t.id === tokenId ? { ...t, status: newStatus } : t));
  setLocalCache('opd_tokens', updated);
}

// 6. IPD & BED CENSUS API
export interface HospitalBedRecord {
  id: string;
  bedNumber: string;
  ward: 'ICU' | 'General Ward' | 'Emergency Trauma' | 'Deluxe Private';
  hospitalId: string;
  isOccupied: boolean;
  patientName?: string;
  patientUhid?: string;
  doctorName?: string;
  diagnosis?: string;
  admittedAt?: string;
}

const SEED_BEDS: HospitalBedRecord[] = [];

export async function getHospitalBeds(hospitalId: string = 'HOSP-01'): Promise<HospitalBedRecord[]> {
  try {
    const { data, error } = await supabase
      .from('hospital_beds')
      .select('*')
      .order('bed_number', { ascending: true });

    if (!error && data) {
      const filtered = data.filter((d: any) => {
        const id = String(d.id || '');
        if (
          id.startsWith('bed-icu-') ||
          id.startsWith('bed-gen-') ||
          id.startsWith('bed-dlx-') ||
          id.startsWith('bed-er-')
        ) {
          return false;
        }
        return true;
      });
      const mapped: HospitalBedRecord[] = filtered.map((d: Record<string, unknown>) => {
        const patName = d.patient_name ? String(d.patient_name) : undefined;
        const isDummy = patName ? isDummyPatientOrCase(patName) : false;
        return {
          id: String(d.id),
          bedNumber: String(d.bed_number),
          ward: (d.ward_name as HospitalBedRecord['ward']) || 'General Ward',
          hospitalId: String(d.hospital_id || hospitalId),
          isOccupied: isDummy ? false : Boolean(d.is_occupied),
          patientName: isDummy ? undefined : patName,
          patientUhid: isDummy ? undefined : (d.patient_uhid ? String(d.patient_uhid) : undefined),
          doctorName: isDummy ? undefined : (d.doctor_name ? String(d.doctor_name) : undefined),
          diagnosis: isDummy ? undefined : (d.notes ? String(d.notes) : undefined),
          admittedAt: isDummy ? undefined : (d.admitted_at ? String(d.admitted_at) : undefined),
        };
      });
      setLocalCache('hospital_beds', mapped);
      return mapped;
    }
  } catch (err) {
    console.warn('Supabase hospital_beds query warning, fallback to cache', err);
  }

  return getLocalCache<HospitalBedRecord[]>('hospital_beds', SEED_BEDS);
}

export async function createHospitalBed(bed: {
  hospitalId: string;
  bedNumber: string;
  ward: HospitalBedRecord['ward'];
  isOccupied?: boolean;
  patientName?: string;
  patientUhid?: string;
  doctorName?: string;
  diagnosis?: string;
}): Promise<HospitalBedRecord> {
  const newBed: HospitalBedRecord = {
    id: `bed-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
    bedNumber: bed.bedNumber.trim().toUpperCase(),
    ward: bed.ward,
    hospitalId: bed.hospitalId,
    isOccupied: Boolean(bed.isOccupied),
    patientName: bed.isOccupied ? bed.patientName?.trim() : undefined,
    patientUhid: bed.isOccupied ? bed.patientUhid?.trim() : undefined,
    doctorName: bed.isOccupied ? bed.doctorName?.trim() : undefined,
    diagnosis: bed.isOccupied ? bed.diagnosis?.trim() : undefined,
    admittedAt: bed.isOccupied ? new Date().toISOString() : undefined,
  };

  try {
    await supabase.from('hospital_beds').insert({
      id: newBed.id,
      bed_number: newBed.bedNumber,
      ward_name: newBed.ward,
      hospital_id: newBed.hospitalId,
      is_occupied: newBed.isOccupied,
      patient_name: newBed.patientName || null,
      patient_uhid: newBed.patientUhid || null,
      doctor_name: newBed.doctorName || null,
      notes: newBed.diagnosis || null,
      admitted_at: newBed.admittedAt || null,
    });
  } catch (err) {
    console.warn('Supabase bed insert warning, using local cache', err);
  }

  const current = getLocalCache<HospitalBedRecord[]>('hospital_beds', SEED_BEDS);
  const updated = [...current, newBed];
  setLocalCache('hospital_beds', updated);
  return newBed;
}

export async function deleteHospitalBed(bedId: string): Promise<void> {
  try {
    await supabase.from('hospital_beds').delete().eq('id', bedId);
  } catch (err) {
    console.warn('Supabase bed delete warning', err);
  }

  const current = getLocalCache<HospitalBedRecord[]>('hospital_beds', SEED_BEDS);
  const updated = current.filter((b) => b.id !== bedId);
  setLocalCache('hospital_beds', updated);
}

export async function admitPatientToBed(
  bedId: string,
  admission: {
    patientName: string;
    patientUhid?: string;
    doctorName: string;
    diagnosis: string;
  }
): Promise<void> {
  const payload = {
    is_occupied: true,
    patient_name: admission.patientName,
    patient_uhid: admission.patientUhid,
    doctor_name: admission.doctorName,
    diagnosis: admission.diagnosis,
    admitted_at: new Date().toISOString(),
  };

  try {
    await supabase.from('hospital_beds').update(payload).eq('id', bedId);
  } catch (err) {
    console.warn('Supabase bed admission update warning', err);
  }

  const current = getLocalCache<HospitalBedRecord[]>('hospital_beds', SEED_BEDS);
  const updated = current.map((b) =>
    b.id === bedId
      ? {
          ...b,
          isOccupied: true,
          patientName: admission.patientName,
          patientUhid: admission.patientUhid,
          doctorName: admission.doctorName,
          diagnosis: admission.diagnosis,
          admittedAt: payload.admitted_at,
        }
      : b
  );
  setLocalCache('hospital_beds', updated);
}

export async function dischargeBed(bedId: string): Promise<void> {
  const payload = {
    is_occupied: false,
    patient_name: null,
    patient_uhid: null,
    doctor_name: null,
    diagnosis: null,
    admitted_at: null,
  };

  try {
    await supabase.from('hospital_beds').update(payload).eq('id', bedId);
  } catch (err) {
    console.warn('Supabase bed discharge update warning', err);
  }

  const current = getLocalCache<HospitalBedRecord[]>('hospital_beds', SEED_BEDS);
  const updated = current.map((b) =>
    b.id === bedId
      ? {
          ...b,
          isOccupied: false,
          patientName: undefined,
          patientUhid: undefined,
          doctorName: undefined,
          diagnosis: undefined,
          admittedAt: undefined,
        }
      : b
  );
  setLocalCache('hospital_beds', updated);
}

// 7. EMERGENCY TRIAGE API
export interface EmergencyTriageRecord {
  id: string;
  hospitalId: string;
  patientName: string;
  age?: number;
  gender?: string;
  triagePriority: 'P1 - Immediate / Red' | 'P2 - Emergent / Amber' | 'P3 - Urgent / Yellow';
  chiefComplaint: string;
  vitals?: { bp?: string; pulse?: string; spo2?: string; gcs?: string };
  assignedDoctor?: string;
  status: 'TRIAGED' | 'IN_RESUS' | 'STABILIZED' | 'TRANSFERRED_ICU' | 'DISCHARGED';
  createdAt: string;
}

const SEED_EMERGENCY: EmergencyTriageRecord[] = [];

export async function getEmergencyTriages(hospitalId: string = 'HOSP-01'): Promise<EmergencyTriageRecord[]> {
  try {
    const { data, error } = await supabase
      .from('emergency_triages')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      const filtered = data.filter((d: any) => {
        const id = String(d.id || '');
        const name = String(d.patient_name || '');
        return !id.startsWith('emg-00') && !isDummyPatientOrCase(name);
      });
      const mapped: EmergencyTriageRecord[] = filtered.map((d: Record<string, unknown>) => ({
        id: String(d.id),
        hospitalId: String(d.hospital_id || hospitalId),
        patientName: String(d.patient_name),
        age: d.age ? Number(d.age) : undefined,
        gender: d.gender ? String(d.gender) : undefined,
        triagePriority: (d.triage_priority as EmergencyTriageRecord['triagePriority']) || 'P2 - Emergent / Amber',
        chiefComplaint: String(d.chief_complaint || 'Emergency triage intake'),
        vitals: (d.vitals as EmergencyTriageRecord['vitals']) || {},
        assignedDoctor: d.assigned_doctor ? String(d.assigned_doctor) : undefined,
        status: (d.status as EmergencyTriageRecord['status']) || 'TRIAGED',
        createdAt: String(d.created_at || new Date().toISOString()),
      }));
      const currentCache = getLocalCache<EmergencyTriageRecord[]>('emergency_triages', SEED_EMERGENCY);
      const merged = [...mapped];
      const mappedIds = new Set(mapped.map(m => m.id));
      for (const cached of currentCache) {
        if (!mappedIds.has(cached.id)) {
          merged.push(cached);
        }
      }

      setLocalCache('emergency_triages', merged);
      return merged;
    }
  } catch (err) {
    console.warn('Supabase emergency_triages query warning', err);
  }

  return getLocalCache<EmergencyTriageRecord[]>('emergency_triages', SEED_EMERGENCY);
}

export async function createEmergencyTriage(triage: {
  hospitalId: string;
  patientName: string;
  age?: number;
  gender?: string;
  triagePriority: EmergencyTriageRecord['triagePriority'];
  chiefComplaint: string;
  vitals?: { bp?: string; pulse?: string; spo2?: string; gcs?: string };
  assignedDoctor?: string;
}): Promise<EmergencyTriageRecord> {
  const newTriage: EmergencyTriageRecord = {
    id: `emg-${Date.now()}`,
    hospitalId: triage.hospitalId,
    patientName: triage.patientName.trim(),
    age: triage.age,
    gender: triage.gender,
    triagePriority: triage.triagePriority,
    chiefComplaint: triage.chiefComplaint.trim(),
    vitals: triage.vitals,
    assignedDoctor: triage.assignedDoctor,
    status: 'TRIAGED',
    createdAt: new Date().toISOString(),
  };

  try {
    await supabase.from('emergency_triages').insert({
      id: newTriage.id,
      hospital_id: newTriage.hospitalId,
      patient_name: newTriage.patientName,
      age: newTriage.age,
      gender: newTriage.gender,
      triage_priority: newTriage.triagePriority,
      chief_complaint: newTriage.chiefComplaint,
      vitals: newTriage.vitals,
      assigned_doctor: newTriage.assignedDoctor,
      status: newTriage.status,
    });
  } catch (err) {
    console.warn('Supabase emergency triage insert warning', err);
  }

  const current = getLocalCache<EmergencyTriageRecord[]>('emergency_triages', SEED_EMERGENCY);
  setLocalCache('emergency_triages', [newTriage, ...current]);
  return newTriage;
}

// 8. BILLING & CASHIER API
export interface BillingInvoiceRecord {
  id: string;
  invoiceNumber: string;
  hospitalId: string;
  patientName: string;
  patientUhid?: string;
  department: string;
  doctorName?: string;
  lineItems: Array<{ item: string; amount: number; category: string }>;
  totalAmount: number;
  paidAmount: number;
  status: 'PAID' | 'PARTIAL' | 'PENDING' | 'INSURANCE_CLAIM';
  paymentMode?: 'Cash' | 'UPI / QR' | 'Card' | 'TPA Insurance';
  paymentRef?: string;
  createdAt: string;
}

const SEED_INVOICES: BillingInvoiceRecord[] = [];

export async function getBillingInvoices(hospitalId: string = 'HOSP-01'): Promise<BillingInvoiceRecord[]> {
  try {
    const { data, error } = await supabase
      .from('billing_invoices')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      const mapped: BillingInvoiceRecord[] = data.map((d: Record<string, unknown>) => ({
        id: String(d.id),
        invoiceNumber: String(d.invoice_number || 'INV-00'),
        hospitalId: String(d.hospital_id || hospitalId),
        patientName: String(d.patient_name),
        patientUhid: d.patient_uhid ? String(d.patient_uhid) : undefined,
        department: String(d.department || 'Hospital Operations'),
        doctorName: d.doctor_name ? String(d.doctor_name) : undefined,
        lineItems: Array.isArray(d.prescribed_items) ? (d.prescribed_items as BillingInvoiceRecord['lineItems']) : (d.line_items as BillingInvoiceRecord['lineItems'] || [{ item: 'Consultation', amount: Number(d.consultation_fee) || 0, category: 'Consultation' }]),
        totalAmount: Number(d.total_payable || d.total_amount || 0),
        paidAmount: Number(d.paid_amount || 0),
        status: (d.payment_status as BillingInvoiceRecord['status']) || 'PENDING',
        paymentMode: (d.payment_method as BillingInvoiceRecord['paymentMode']) || undefined,
        paymentRef: undefined, // no payment_ref in schema
        createdAt: String(d.created_at || new Date().toISOString()),
      }));
      setLocalCache('billing_invoices', mapped);
      return mapped;
    }
  } catch (err) {
    console.warn('Supabase billing_invoices query warning', err);
  }

  return getLocalCache<BillingInvoiceRecord[]>('billing_invoices', SEED_INVOICES);
}

export async function collectInvoicePayment(
  invoiceId: string,
  amount: number,
  mode: BillingInvoiceRecord['paymentMode'],
  ref: string
): Promise<void> {
  const payload = {
    paid_amount: amount,
    payment_status: 'PAID',
    payment_method: mode,
    updated_at: new Date().toISOString(),
  };

  try {
    await supabase.from('billing_invoices').update(payload).eq('id', invoiceId);
  } catch (err) {
    console.warn('Supabase invoice payment update warning', err);
  }

  const current = getLocalCache<BillingInvoiceRecord[]>('billing_invoices', SEED_INVOICES);
  const updated = current.map((inv) =>
    inv.id === invoiceId
      ? {
          ...inv,
          paidAmount: amount,
          status: 'PAID' as const,
          paymentMode: mode,
          paymentRef: ref,
        }
      : inv
  );
  setLocalCache('billing_invoices', updated);
}

export async function createConsultationInvoice(invoice: {
  hospitalId: string;
  patientName: string;
  patientUhid?: string;
  doctorName: string;
  department: string;
  consultationFee: number;
  prescriptionItems?: Array<{ medicine: string; dosage: string; duration: string }>;
}): Promise<BillingInvoiceRecord> {
  const invNumber = `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const lineItems: BillingInvoiceRecord['lineItems'] = [
    {
      item: `Doctor Consultation (${invoice.doctorName})`,
      amount: invoice.consultationFee,
      category: 'Consultation',
    },
  ];

  if (invoice.prescriptionItems && invoice.prescriptionItems.length > 0) {
    for (const med of invoice.prescriptionItems) {
      lineItems.push({
        item: `Pharmacy: ${med.medicine} (${med.dosage}, ${med.duration})`,
        amount: 250,
        category: 'Pharmacy',
      });
    }
  }

  const totalAmount = lineItems.reduce((acc, curr) => acc + curr.amount, 0);

  const newInvoice: BillingInvoiceRecord = {
    id: `inv-${Date.now()}`,
    invoiceNumber: invNumber,
    hospitalId: invoice.hospitalId,
    patientName: invoice.patientName,
    patientUhid: invoice.patientUhid,
    doctorName: invoice.doctorName,
    department: invoice.department,
    lineItems,
    totalAmount,
    paidAmount: 0,
    status: 'PENDING',
    createdAt: new Date().toISOString(),
  };

  try {
    await supabase.from('billing_invoices').insert({
      id: newInvoice.id,
      invoice_number: newInvoice.invoiceNumber,
      hospital_id: newInvoice.hospitalId,
      patient_name: newInvoice.patientName,
      patient_uhid: newInvoice.patientUhid,
      doctor_name: newInvoice.doctorName,
      department: newInvoice.department,
      prescribed_items: newInvoice.lineItems,
      total_amount: newInvoice.totalAmount,
      total_payable: newInvoice.totalAmount,
      consultation_fee: invoice.consultationFee,
      paid_amount: 0,
      payment_status: 'PENDING',
      created_at: newInvoice.createdAt,
    });
  } catch (err) {
    console.warn('Supabase billing invoice insert warning', err);
  }

  const current = getLocalCache<BillingInvoiceRecord[]>('billing_invoices', SEED_INVOICES);
  setLocalCache('billing_invoices', [newInvoice, ...current]);

  // Mirror into hospital notification queue for immediate staff awareness
  try {
    if (typeof window !== 'undefined') {
      const rawNotifs = localStorage.getItem('hospital_notifications');
      const notifs = rawNotifs ? JSON.parse(rawNotifs) : [];
      notifs.unshift({
        id: `notif-${Date.now()}`,
        title: 'New Consultation Checkout Pending',
        message: `Consultation completed by ${invoice.doctorName} for ${invoice.patientName}. Invoice #${invNumber} (₹${totalAmount}) queued for payment.`,
        type: 'BILLING',
        time: new Date().toLocaleTimeString(),
        read: false,
      });
      localStorage.setItem('hospital_notifications', JSON.stringify(notifs.slice(0, 30)));
    }
  } catch {
    // Ignore
  }

  return newInvoice;
}

// 9. SUPPLY CHAIN & INVENTORY API
export interface InventoryItemRecord {
  id: string;
  sku: string;
  hospitalId: string;
  itemName: string;
  category: 'Pharmaceuticals' | 'Surgical & Sterile' | 'Diagnostics' | 'PPE & Consumables';
  currentStock: number;
  minThreshold: number;
  unitPrice: number;
  unit: string;
  batchNumber: string;
  expiryDate: string;
  supplierName: string;
}

const SEED_INVENTORY: InventoryItemRecord[] = [
  { id: 'inv-med-01', sku: 'SKU-TEL-40', hospitalId: 'HOSP-01', itemName: 'Telmisartan 40mg Tab', category: 'Pharmaceuticals', currentStock: 480, minThreshold: 100, unitPrice: 8.5, unit: 'Strips', batchNumber: 'BAT-2026-09A', expiryDate: '2028-06-30', supplierName: 'MedPlus Pharma Logistics' },
  { id: 'inv-med-02', sku: 'SKU-AML-05', hospitalId: 'HOSP-01', itemName: 'Amlodipine 5mg Tab', category: 'Pharmaceuticals', currentStock: 320, minThreshold: 80, unitPrice: 5.0, unit: 'Strips', batchNumber: 'BAT-2026-08C', expiryDate: '2028-04-30', supplierName: 'MedPlus Pharma Logistics' },
  { id: 'inv-med-03', sku: 'SKU-SAL-01', hospitalId: 'HOSP-01', itemName: 'Normal Saline (0.9% NaCl) 500ml', category: 'Surgical & Sterile', currentStock: 42, minThreshold: 150, unitPrice: 45.0, unit: 'Bottles', batchNumber: 'BAT-2026-07K', expiryDate: '2027-12-31', supplierName: 'Apex Surgical Distributors' },
  { id: 'inv-med-04', sku: 'SKU-PAR-65', hospitalId: 'HOSP-01', itemName: 'Paracetamol 650mg Tab', category: 'Pharmaceuticals', currentStock: 1200, minThreshold: 300, unitPrice: 3.2, unit: 'Strips', batchNumber: 'BAT-2026-09B', expiryDate: '2029-01-31', supplierName: 'MedPlus Pharma Logistics' },
  { id: 'inv-surg-01', sku: 'SKU-SYR-05', hospitalId: 'HOSP-01', itemName: 'Disposable Sterile Syringe 5ml', category: 'PPE & Consumables', currentStock: 85, minThreshold: 200, unitPrice: 6.5, unit: 'Units', batchNumber: 'BAT-2026-05E', expiryDate: '2029-05-31', supplierName: 'Apex Surgical Distributors' },
  { id: 'inv-surg-02', sku: 'SKU-GLV-07', hospitalId: 'HOSP-01', itemName: 'Surgical Nitrile Gloves (Medium)', category: 'PPE & Consumables', currentStock: 650, minThreshold: 200, unitPrice: 12.0, unit: 'Pairs', batchNumber: 'BAT-2026-06F', expiryDate: '2028-09-30', supplierName: 'Apex Surgical Distributors' },
];

export async function getInventoryItems(hospitalId: string = 'HOSP-01'): Promise<InventoryItemRecord[]> {
  try {
    const { data, error } = await supabase
      .from('inventory_items')
      .select('*')
      .order('item_name', { ascending: true });

    if (!error && data) {
      const mapped: InventoryItemRecord[] = data.map((d: Record<string, unknown>) => ({
        id: String(d.id),
        sku: String(d.sku || d.item_code || 'SKU-00'),
        hospitalId: String(d.hospital_id || hospitalId),
        itemName: String(d.item_name || d.name),
        category: (d.category as InventoryItemRecord['category']) || 'Pharmaceuticals',
        currentStock: Number(d.quantity_in_stock || d.current_stock || 0),
        minThreshold: Number(d.reorder_level || d.min_threshold || 50),
        unitPrice: Number(d.unit_price || 0),
        unit: String(d.unit || 'Units'),
        batchNumber: String(d.batch_number || 'BAT-01'),
        expiryDate: String(d.expiry_date || '2028-12-31'),
        supplierName: String(d.supplier_name || 'Authorized Supplier'),
      }));
      setLocalCache('inventory_items', mapped);
      return mapped;
    }
  } catch (err) {
    console.warn('Supabase inventory_items query warning', err);
  }

  return getLocalCache<InventoryItemRecord[]>('inventory_items', SEED_INVENTORY);
}

export interface PurchaseOrderRecord {
  id: string;
  poNumber: string;
  hospitalId: string;
  vendorName: string;
  itemName: string;
  quantity: number;
  unitPrice: number;
  totalCost: number;
  status: 'ISSUED' | 'ACKNOWLEDGED' | 'IN_TRANSIT' | 'DELIVERED';
  expectedDelivery: string;
  createdAt: string;
}

const SEED_POS: PurchaseOrderRecord[] = [
  {
    id: 'po-001',
    poNumber: 'PO-2026-042',
    hospitalId: 'HOSP-01',
    vendorName: 'Apex Surgical Distributors',
    itemName: 'Normal Saline (0.9% NaCl) 500ml',
    quantity: 300,
    unitPrice: 45.0,
    totalCost: 13500,
    status: 'IN_TRANSIT',
    expectedDelivery: '2026-10-02',
    createdAt: '2026-09-28T10:00:00.000Z',
  },
  {
    id: 'po-002',
    poNumber: 'PO-2026-043',
    hospitalId: 'HOSP-01',
    vendorName: 'Apex Surgical Distributors',
    itemName: 'Disposable Sterile Syringe 5ml',
    quantity: 500,
    unitPrice: 6.5,
    totalCost: 3250,
    status: 'ACKNOWLEDGED',
    expectedDelivery: '2026-10-03',
    createdAt: '2026-09-29T08:30:00.000Z',
  },
];

export async function getPurchaseOrders(hospitalId: string = 'HOSP-01'): Promise<PurchaseOrderRecord[]> {
  try {
    const { data, error } = await supabase
      .from('purchase_orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      const mapped: PurchaseOrderRecord[] = data.map((d: Record<string, unknown>) => ({
        id: String(d.id),
        poNumber: String(d.po_number || 'PO-00'),
        hospitalId: String(d.hospital_id || hospitalId),
        vendorName: String(d.vendor_name || 'Vendor Partner'),
        itemName: String(d.item_name || 'Procured Supply'),
        quantity: Number(d.quantity || 1),
        unitPrice: Number(d.unit_price || 0),
        totalCost: Number(d.total_cost || 0),
        status: (d.status as PurchaseOrderRecord['status']) || 'ISSUED',
        expectedDelivery: String(d.expected_delivery || '2026-10-05'),
        createdAt: String(d.created_at || new Date().toISOString()),
      }));
      setLocalCache('purchase_orders', mapped);
      return mapped;
    }
  } catch (err) {
    console.warn('Supabase purchase_orders query warning', err);
  }

  return getLocalCache<PurchaseOrderRecord[]>('purchase_orders', SEED_POS);
}

export async function createPurchaseOrder(po: {
  hospitalId: string;
  vendorName: string;
  itemName: string;
  quantity: number;
  unitPrice: number;
  expectedDelivery: string;
}): Promise<PurchaseOrderRecord> {
  const newPo: PurchaseOrderRecord = {
    id: `po-${Date.now()}`,
    poNumber: `PO-2026-${Math.floor(100 + Math.random() * 900)}`,
    hospitalId: po.hospitalId,
    vendorName: po.vendorName,
    itemName: po.itemName,
    quantity: po.quantity,
    unitPrice: po.unitPrice,
    totalCost: po.quantity * po.unitPrice,
    status: 'ISSUED',
    expectedDelivery: po.expectedDelivery,
    createdAt: new Date().toISOString(),
  };

  try {
    await supabase.from('purchase_orders').insert({
      id: newPo.id,
      po_number: newPo.poNumber,
      hospital_id: newPo.hospitalId,
      vendor_name: newPo.vendorName,
      item_name: newPo.itemName,
      quantity: newPo.quantity,
      unit_price: newPo.unitPrice,
      total_cost: newPo.totalCost,
      status: newPo.status,
      expected_delivery: newPo.expectedDelivery,
    });
  } catch (err) {
    console.warn('Supabase PO insert warning', err);
  }

  const current = getLocalCache<PurchaseOrderRecord[]>('purchase_orders', SEED_POS);
  setLocalCache('purchase_orders', [newPo, ...current]);
  return newPo;
}

