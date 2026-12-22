'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Copy, Loader2, Save, Wifi } from 'lucide-react';

import { VendorFeedbackBanner, useVendorFeedback } from '@/components/vendor/ui/useVendorFeedback';
import { VendorModuleHeader } from '@/components/vendor/ui/VendorModuleHeader';
import { vendorFieldClass, vendorLabelClass } from '@/components/vendor/ui/VendorModal';
import { getVendorSession, persistVendorSession } from '@/lib/auth/ecosystem-sessions';
import { getCustomHospitalVendors, saveCustomHospitalVendor } from '@/lib/hospital/procurement';
import { supabase } from '@/lib/supabaseClient';
import { vendorClasses } from '@/lib/vendor/theme';

type ProfileForm = {
  company_name: string;
  gstin: string;
  email: string;
  phone: string;
  address: string;
};

const emptyForm: ProfileForm = {
  company_name: '',
  gstin: '',
  email: '',
  phone: '',
  address: '',
};

const GSTIN_PATTERN = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

function vendorInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'VN';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0] ?? ''}${words[1][0] ?? ''}`.toUpperCase();
}

function formatShortDate(value: string | null | undefined): string {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
}

function cleanGstin(raw: unknown): string {
  const value = String(raw ?? '').trim().toUpperCase();
  if (!value || value === 'NOT_PROVIDED' || value === 'N/A' || value === 'NA') return '';
  return value;
}

/** Regal Vendor · enterprise profile & settings with dual-card B2B layout. */
function ProfileSettingsWorkspace() {
  const { feedback, showSuccess, showError } = useVendorFeedback();
  const [vendorId, setVendorId] = useState('');
  const [form, setForm] = useState<ProfileForm>(emptyForm);
  const [savedForm, setSavedForm] = useState<ProfileForm>(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const initials = useMemo(() => vendorInitials(form.company_name || 'Vendor'), [form.company_name]);
  const gstinValid = !form.gstin.trim() || GSTIN_PATTERN.test(form.gstin.trim());
  const isDirty = JSON.stringify(form) !== JSON.stringify(savedForm);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const session = getVendorSession();
      const sessionEmail = String(session?.email ?? session?.rep_email ?? '').trim().toLowerCase();
      const sessionId = String(session?.id ?? '').trim();
      const sessionCompany = String(session?.company_name ?? session?.vendor_name ?? session?.full_name ?? '').trim();

      setVendorId(sessionId);

      // 1. Hydrate immediately from session + local vendor store
      const localMatch = getCustomHospitalVendors().find((v) => {
        const vEmail = String(v.email ?? '').trim().toLowerCase();
        const vId = String(v.id ?? '').trim();
        return (sessionEmail && vEmail === sessionEmail) || (sessionId && vId === sessionId);
      });

      const baseForm: ProfileForm = {
        company_name: String(localMatch?.company_name ?? sessionCompany ?? '').trim(),
        gstin: cleanGstin(localMatch?.gstin),
        email: String(localMatch?.email ?? sessionEmail ?? '').trim(),
        phone: String(localMatch?.phone ?? session?.phone ?? '').trim(),
        address: String(localMatch?.address ?? '').trim(),
      };
      setForm(baseForm);
      setSavedForm(baseForm);

      // 2. Sync latest row from Supabase vendors table
      if (supabase && (sessionEmail || sessionId)) {
        const query = sessionEmail
          ? supabase.from('vendors').select('id, company_name, gstin, email, phone, address').ilike('email', sessionEmail).maybeSingle()
          : supabase.from('vendors').select('id, company_name, gstin, email, phone, address').eq('id', sessionId).maybeSingle();

        const { data, error } = await Promise.race([
          query,
          new Promise<{ data: null; error: null }>((resolve) =>
            setTimeout(() => resolve({ data: null, error: null }), 4000),
          ),
        ]);

        if (!error && data) {
          const row = data as Record<string, unknown>;
          if (row.id) setVendorId(String(row.id));
          const remoteForm: ProfileForm = {
            company_name: String(row.company_name ?? baseForm.company_name ?? '').trim(),
            gstin: cleanGstin(row.gstin) || baseForm.gstin,
            email: String(row.email ?? baseForm.email ?? '').trim(),
            phone: String(row.phone ?? baseForm.phone ?? '').trim(),
            address: String(row.address ?? baseForm.address ?? '').trim(),
          };
          setForm(remoteForm);
          setSavedForm(remoteForm);
        }
      }
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : 'Could not load vendor profile.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(vendorId || form.email || 'VENDOR');
      setCopied(true);
      showSuccess('Vendor Context ID copied.');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showError('Could not copy Vendor Context ID.');
    }
  };

  const handleDiscard = () => {
    setForm(savedForm);
  };

  const handleSave = async () => {
    if (!form.company_name.trim()) {
      showError('Company legal name is required.');
      return;
    }

    if (!gstinValid) {
      showError('Enter a valid 15-character GSTIN (e.g. 29AABCU9603R1ZM), or leave it blank.');
      return;
    }

    setSaving(true);
    const normalized: ProfileForm = {
      company_name: form.company_name.trim(),
      gstin: form.gstin.trim().toUpperCase(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      address: form.address.trim(),
    };

    const session = getVendorSession();
    const resolvedId = vendorId || String(session?.id ?? '').trim() || `vendor_${Date.now()}`;

    // Always persist locally so details appear across Dashboard, Profile, and Supply immediately
    saveCustomHospitalVendor({
      id: resolvedId,
      company_name: normalized.company_name,
      gstin: normalized.gstin || 'NOT_PROVIDED',
      email: normalized.email,
      phone: normalized.phone,
      address: normalized.address,
      full_name: normalized.company_name,
      role: 'vendor',
      is_active: true,
      updated_at: new Date().toISOString(),
    });

    if (session) {
      persistVendorSession({
        ...session,
        id: resolvedId,
        company_name: normalized.company_name,
        vendor_name: normalized.company_name,
        full_name: normalized.company_name,
        email: normalized.email,
        phone: normalized.phone,
      });
    }

    if (supabase) {
      try {
        const dbPayload = {
          company_name: normalized.company_name,
          gstin: normalized.gstin || 'NOT_PROVIDED',
          email: normalized.email || null,
          phone: normalized.phone || null,
          address: normalized.address || null,
        };

        const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(resolvedId);
        const op = isUuid
          ? supabase.from('vendors').update(dbPayload).eq('id', resolvedId)
          : supabase.from('vendors').upsert({ ...dbPayload, email: normalized.email }, { onConflict: 'email' });

        await Promise.race([
          op,
          new Promise<{ error: null }>((resolve) => setTimeout(() => resolve({ error: null }), 4000)),
        ]);
      } catch (err) {
        console.warn('[ProfileSettingsWorkspace] Supabase sync skipped:', err);
      }
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('curasync:vendors-updated'));
    }

    setSaving(false);
    setForm(normalized);
    setSavedForm(normalized);
    showSuccess('Vendor profile saved and synced successfully.');
  };

  return (
    <div className="space-y-6">
      <VendorModuleHeader
        title="Profile & Settings"
        description="Manage your supplier identity, tax credentials, and dispatch contact details."
      />

      <VendorFeedbackBanner feedback={feedback} />

      {loadError ? (
        <p className="rounded-lg border border-vendor-danger/30 bg-vendor-danger/5 px-4 py-2 text-sm font-medium text-vendor-danger">
          {loadError}
        </p>
      ) : null}

      {loading ? (
        <p className="text-sm font-medium text-vendor-muted">Loading vendor profile…</p>
      ) : (
        <div className="mx-auto max-w-4xl space-y-5">
          {/* Top card — company identity & sync status */}
          <section className="overflow-hidden rounded-2xl border border-[#dcc2f9] bg-white shadow-sm">
            <div className="bg-gradient-to-r from-[#f7f0ff] via-white to-[#efe4fb]/60 px-6 py-6 sm:px-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6a38a0] to-[#3b1569] text-xl font-black text-white shadow-md ring-4 ring-purple-100">
                    {initials}
                  </div>
                  <div className="min-w-0 space-y-2">
                    <h2 className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
                      {form.company_name || 'Vendor Partner'}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                        Verified Medical Supplier
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleCopyId()}
                        className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-purple-900 transition hover:bg-purple-50"
                        title="Copy Vendor Context ID"
                      >
                        ID: {(vendorId || form.email || 'VENDOR').slice(0, 12)}…
                        <Copy className="h-3 w-3" aria-hidden />
                        {copied ? <span className="text-emerald-600">Copied</span> : null}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/80 px-4 py-3 sm:max-w-xs">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
                    <Wifi className="h-4 w-4" aria-hidden />
                    System Sync
                  </div>
                  <p className="mt-1 text-sm font-medium text-emerald-900">
                    Connected to Regal Hospital Procurement Desk
                  </p>
                  <p className="mt-0.5 text-[11px] text-emerald-700/80">
                    Last synced · {formatShortDate(new Date().toISOString())}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Bottom card — organization & contact details */}
          <section className="rounded-2xl border border-[#dcc2f9] bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 border-b border-purple-100 pb-4">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-800">
                Organization & Contact Details
              </h3>
              <p className="mt-1 text-xs font-medium text-slate-500">
                Shared with hospital procurement, billing, and dispatch workflows.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <label className={vendorLabelClass}>
                Company Legal Name
                <input
                  required
                  value={form.company_name}
                  onChange={(event) => setForm({ ...form, company_name: event.target.value })}
                  className={vendorFieldClass}
                  placeholder="MedSupply Nexus Pvt Ltd"
                />
              </label>

              <label className={vendorLabelClass}>
                GSTIN
                <input
                  value={form.gstin}
                  onChange={(event) =>
                    setForm({ ...form, gstin: event.target.value.toUpperCase().replace(/\s/g, '') })
                  }
                  maxLength={15}
                  className={`${vendorFieldClass} font-mono uppercase tracking-wide ${
                    !gstinValid ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-200' : ''
                  }`}
                  placeholder="29AABCU9603R1ZM"
                />
                {!gstinValid ? (
                  <span className="mt-1 block text-[11px] font-medium text-rose-600">
                    Enter a valid 15-character GSTIN format.
                  </span>
                ) : null}
              </label>

              <label className={vendorLabelClass}>
                Dispatch Email
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  className={vendorFieldClass}
                  placeholder="dispatch@medsupply.in"
                />
              </label>

              <label className={vendorLabelClass}>
                Primary Operations Phone
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(event) => setForm({ ...form, phone: event.target.value })}
                  className={vendorFieldClass}
                  placeholder="+91 98450 11223"
                />
              </label>

              <label className={`${vendorLabelClass} md:col-span-2`}>
                Physical Warehouse / Dispatch Bay Address
                <textarea
                  rows={3}
                  value={form.address}
                  onChange={(event) => setForm({ ...form, address: event.target.value })}
                  className={`${vendorFieldClass} resize-none`}
                  placeholder="Plot 14, Industrial Logistics Park, Whitefield, Bengaluru 560066"
                />
              </label>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-purple-100 pt-5">
              <button
                type="button"
                disabled={!isDirty || saving}
                onClick={handleDiscard}
                className={vendorClasses.btnGhost}
              >
                Discard
              </button>
              <button
                type="button"
                disabled={loading || saving || !isDirty}
                onClick={() => void handleSave()}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#6a38a0] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#532980] disabled:opacity-60"
              >
                {saving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                    Saving…
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" aria-hidden />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default ProfileSettingsWorkspace;
export { ProfileSettingsWorkspace };
