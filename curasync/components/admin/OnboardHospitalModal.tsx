'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import { toast } from 'sonner';

import { GeneratePasscodeButton } from '@/components/auth/GeneratePasscodeButton';
import { generatePasscodeFromEmail } from '@/lib/auth/passcode-from-email';
import { saveCustomHospitalTenant } from '@/lib/super-admin/hospital-tenants';
import { saveCustomHospitalStaff } from '@/lib/super-admin/staff-credentials-loader';
import { supabase } from '@/lib/supabase';

const HOSPITAL_ADMIN_DEPARTMENT = 'HOSPITAL ADMINISTRATION';

export type OnboardHospitalResult = {
  hospitalId: string;
  hospitalCode: string;
  hospitalName: string;
  adminName: string;
  adminEmail: string;
  passcode: string;
  staffRecordId: string;
};

type OnboardHospitalModalProps = {
  open: boolean;
  onClose: () => void;
  onSuccess: (result: OnboardHospitalResult) => void;
  defaultHospitalCode?: string;
};

export function OnboardHospitalModal({
  open,
  onClose,
  onSuccess,
  defaultHospitalCode = '',
}: OnboardHospitalModalProps) {
  const [hospitalCode, setHospitalCode] = useState(defaultHospitalCode);
  const [hospitalName, setHospitalName] = useState('');
  const [city, setCity] = useState('');
  const [adminName, setAdminName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPasscode, setAdminPasscode] = useState('');
  const [passcodeManual, setPasscodeManual] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const applyPasscodeFromEmail = (email: string, manual = passcodeManual) => {
    if (manual) return;
    setAdminPasscode(generatePasscodeFromEmail(email) ?? '');
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const code = hospitalCode.trim().toUpperCase();
      const name = hospitalName.trim();
      const location = city.trim();
      const fullName = adminName.trim();
      const email = adminEmail.trim().toLowerCase();
      const passcode = adminPasscode.trim();

      if (!code || !name || !location || !fullName || !email || !passcode) {
        throw new Error('All hospital and admin fields are required.');
      }

      const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(code);
      const hospitalId = isUuid
        ? code
        : typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `hosp_${Date.now()}`;

      const hospitalRecord = {
        id: hospitalId,
        name,
        hospital_code: code,
        city: location,
        status: 'Active',
        is_active: true,
      };

      // Attempt Supabase insert if available
      let dbHospitalId = hospitalId;
      if (supabase) {
        try {
          const { data: hosp, error: hospitalError } = await supabase
            .from('hospitals')
            .insert(hospitalRecord)
            .select('id, hospital_code, name, city, status')
            .maybeSingle();

          if (hospitalError) {
            console.warn('[onboard] Supabase hospital insert warning:', hospitalError.message);
          } else if (hosp?.id) {
            dbHospitalId = String(hosp.id);
          }
        } catch (dbErr) {
          console.warn('[onboard] Supabase hospital insert skipped:', dbErr);
        }
      }

      // Always save to persistent local storage
      saveCustomHospitalTenant({
        ...hospitalRecord,
        id: dbHospitalId,
      });

      const staffIdCode = `${code}-ADM01`;
      const staffRecordId =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `staff_${Date.now()}`;

      const staffRecord = {
        id: staffRecordId,
        hospital_id: dbHospitalId,
        hospital_code: code,
        staff_id_code: staffIdCode,
        employee_id: staffIdCode,
        full_name: fullName,
        email,
        passcode_key: passcode,
        role: 'Admin',
        department: HOSPITAL_ADMIN_DEPARTMENT,
        consultation_fee: 0,
        is_active: true,
      };

      if (supabase) {
        try {
          const { error: adminError } = await supabase
            .from('hospital_staff')
            .insert(staffRecord);

          if (adminError) {
            console.warn('[onboard] Supabase hospital_staff insert warning:', adminError.message);
          }
        } catch (adminErr) {
          console.warn('[onboard] Supabase admin insert skipped:', adminErr);
        }

        try {
          await supabase.from('hospital_tenants').upsert(
            {
              hospital_id: dbHospitalId,
              hospital_name: name,
              hospital_code: code,
              city: location,
              status: 'Active',
            },
            { onConflict: 'hospital_id' },
          );
        } catch (tenantErr) {
          console.warn('[onboard] hospital_tenants mirror skipped:', tenantErr);
        }
      }

      // Always save admin to persistent local storage
      saveCustomHospitalStaff(staffRecord);

      // Notify all listening components and portals
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('curasync:hospitals-updated', {
          detail: { hospital: hospitalRecord, staff: staffRecord },
        }));
      }

      toast.success(`${name} (${code}) successfully onboarded with Hospital Admin.`);

      onSuccess({
        hospitalId: String(dbHospitalId),
        hospitalCode: code,
        hospitalName: name,
        adminName: fullName,
        adminEmail: email,
        passcode,
        staffRecordId: String(staffRecordId),
      });

      setHospitalName('');
      setAdminName('');
      setAdminEmail('');
      setAdminPasscode('');
      onClose();
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : typeof err === 'object' && err !== null && 'message' in err && typeof (err as { message: unknown }).message === 'string'
            ? (err as { message: string }).message
            : 'Failed to onboard hospital.';
      setError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl border border-slate-200">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-black text-slate-900">Onboard New Hospital</h2>
            <p className="mt-1 text-xs text-slate-500">
              Creates the hospital tenant and provisions the initial Hospital Admin in{' '}
              <code className="font-mono text-[10px]">public.hospital_staff</code>.
            </p>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
            <X className="h-4 w-4" />
          </button>
        </div>

        {error && (
          <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div>
            <label className="text-[11px] font-bold uppercase text-slate-500">Hospital Name</label>
            <input
              value={hospitalName}
              maxLength={80}
              onChange={(e) => setHospitalName(e.target.value.replace(/[^a-zA-Z0-9\s&.\-]/g, ''))}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              placeholder="e.g. City Hospital"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-bold uppercase text-slate-500">Hospital Code</label>
              <input
                value={hospitalCode}
                maxLength={20}
                onChange={(e) => setHospitalCode(e.target.value.toUpperCase().replace(/[^A-Z0-9\-]/g, ''))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs"
                placeholder="e.g. HOSP-00"
                required
              />
            </div>
            <div>
              <label className="text-[11px] font-bold uppercase text-slate-500">City / Location</label>
              <input
                value={city}
                maxLength={50}
                onChange={(e) => setCity(e.target.value.replace(/[^a-zA-Z\s,.\-]/g, ''))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                placeholder="e.g. City name"
                required
              />
            </div>
          </div>

          <div className="rounded-xl border border-purple-100 bg-purple-50/40 px-3 py-2">
            <p className="text-[10px] font-bold uppercase tracking-wide text-purple-700">
              Initial Hospital Admin
            </p>
            <p className="mt-0.5 text-[11px] text-slate-600">
              This is the only credential created at onboarding. Departmental staff are added later
              from the Hospital App.
            </p>
          </div>

          <div>
            <label className="text-[11px] font-bold uppercase text-slate-500">Admin Full Name</label>
            <input
              value={adminName}
              maxLength={60}
              onChange={(e) => setAdminName(e.target.value.replace(/[^a-zA-Z\s.\-]/g, ''))}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              placeholder="e.g. Full name"
              required
            />
          </div>

          <div>
            <label className="text-[11px] font-bold uppercase text-slate-500">Admin Email</label>
            <input
              type="email"
              maxLength={100}
              value={adminEmail}
              onChange={(e) => {
                const email = e.target.value;
                setAdminEmail(email);
                applyPasscodeFromEmail(email);
              }}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              placeholder="name@email.com"
              required
            />
          </div>

          <div>
            <label className="text-[11px] font-bold uppercase text-slate-500">Security Passcode</label>
            <div className="mt-1 flex gap-2">
              <input
                type="text"
                value={adminPasscode}
                onChange={(e) => {
                  setPasscodeManual(true);
                  setAdminPasscode(e.target.value);
                }}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs"
                placeholder="e.g. HOSP#EMAIL@2026"
                required
              />
              <GeneratePasscodeButton
                email={adminEmail}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-purple-200 bg-purple-50 px-3 text-[10px] font-bold text-purple-700"
                onGenerate={(passcode) => {
                  setPasscodeManual(false);
                  setAdminPasscode(passcode);
                  setError(null);
                }}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-purple-600 px-4 py-1.5 text-xs font-bold text-white disabled:opacity-60"
            >
              {submitting ? 'Provisioning…' : 'Create Hospital & Admin'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
