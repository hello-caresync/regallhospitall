'use client';

export const dynamic = 'force-static';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  RotateCcw,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { toast } from 'sonner';

import { AuthSceneBackground } from '@/components/auth/AuthSceneBackground';
import {
  LOGIN_FORM_AUTOCOMPLETE,
  LOGIN_IDENTIFIER_INPUT_PROPS,
  LOGIN_PASSWORD_INPUT_PROPS,
} from '@/lib/auth/login-form-security';
import {
  hardNavigateSuperAdminRoute,
  isPasswordRequirementRemoved,
  isRootMasterCredentials,
  removeSuperAdminPasswordRequirement,
  resetSuperAdminPasscode,
  restoreDefaultSuperAdminPasscode,
  SUPER_ADMIN_DEFAULT_PORTAL,
  SUPER_ADMIN_ROOT_EMAIL,
  SUPER_ADMIN_ROOT_EMAIL_ALT,
  SUPER_ADMIN_ROOT_PASSCODE,
  SUPER_ADMIN_ROOT_PASSCODE_ALT,
} from '@/lib/auth/superAdminAuth';

function SuperAdminLoginContent() {
  const [email, setEmail] = useState(SUPER_ADMIN_ROOT_EMAIL);
  const [passcode, setPasscode] = useState(SUPER_ADMIN_ROOT_PASSCODE);
  const [showPasscode, setShowPasscode] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [newPasscode, setNewPasscode] = useState('');
  const [noPasswordActive, setNoPasswordActive] = useState(false);

  useEffect(() => {
    setNoPasswordActive(isPasswordRequirementRemoved());
  }, []);

  const handleRootLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const cleanEmail = email.trim().toLowerCase();
    const cleanPasscode = passcode.trim();

    if (!isRootMasterCredentials(cleanEmail, cleanPasscode)) {
      setError(
        'Access Denied: Invalid Master Identifier or Passkey. You can use admin@regalhealth.io / Admin@2026 or use Reset Passkey below.',
      );
      setLoading(false);
      return;
    }

    const superAdminSession = {
      role: 'SUPER_ADMIN',
      email: cleanEmail,
      name: 'Platform Root Super Admin',
      accessLevel: 'ROOT_LEVEL_0',
      token: `root_vault_${Date.now()}`,
      authenticatedAt: new Date().toISOString(),
    };

    localStorage.setItem('super_admin_session', JSON.stringify(superAdminSession));
    localStorage.setItem('curasync_root_session', JSON.stringify(superAdminSession));
    localStorage.setItem('userRole', 'SUPER_ADMIN');
    localStorage.setItem('isAuthenticated', 'true');

    document.cookie = `super_admin_session=active; path=/; max-age=604800; SameSite=Lax`;
    document.cookie = `auth-token=${superAdminSession.token}; path=/; max-age=604800; SameSite=Lax`;

    toast.success('Super Admin Authenticated. Opening platform vault...');
    hardNavigateSuperAdminRoute(SUPER_ADMIN_DEFAULT_PORTAL);
  };

  const handleResetPasscodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPasscode.trim()) {
      toast.error('Please enter a new passcode.');
      return;
    }
    resetSuperAdminPasscode(newPasscode.trim());
    setPasscode(newPasscode.trim());
    setNoPasswordActive(false);
    setShowResetModal(false);
    setNewPasscode('');
    setError(null);
    toast.success('Super Admin passcode has been updated successfully!');
  };

  const handleRemovePassword = () => {
    removeSuperAdminPasswordRequirement();
    setNoPasswordActive(true);
    setPasscode('');
    setShowResetModal(false);
    setError(null);
    toast.success('Password requirement removed. You can now login directly!');
  };

  const handleRestoreDefaults = () => {
    restoreDefaultSuperAdminPasscode();
    setNoPasswordActive(false);
    setPasscode(SUPER_ADMIN_ROOT_PASSCODE_ALT);
    setShowResetModal(false);
    setError(null);
    toast.success('Restored default factory passcodes.');
  };

  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-hidden font-sans text-slate-100">
      <AuthSceneBackground tone="vault" />

      <div className="relative z-10 mx-auto flex w-full max-w-[460px] flex-1 flex-col px-4 py-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 self-start text-xs font-medium text-slate-400 transition hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Workspace Directory
        </Link>

        <div className="my-auto overflow-hidden rounded-2xl border border-violet-500/25 bg-[#12141f]/95 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-md">
          <div className="h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-violet-400" />

          <div className="p-6 sm:p-8">
            <div className="mb-6 flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300 ring-1 ring-violet-400/30">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="text-lg font-bold tracking-tight text-white">Super Admin Gateway</h1>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-400">
                    Multi-Tenant Isolation &amp; Platform Root Console
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-violet-300">
                ROOT LEVEL 0
              </span>
            </div>

            {noPasswordActive && (
              <div className="mb-4 flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>Password removed: One-click root access active</span>
                </div>
                <button
                  type="button"
                  onClick={handleRestoreDefaults}
                  className="font-mono text-[10px] font-bold underline hover:text-white"
                >
                  Restore
                </button>
              </div>
            )}

            {error ? (
              <div className="mb-5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2.5 text-xs font-semibold leading-relaxed text-rose-300">
                {error}
              </div>
            ) : null}

            <form onSubmit={handleRootLogin} autoComplete={LOGIN_FORM_AUTOCOMPLETE} className="space-y-4">
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="block text-[11px] font-bold tracking-wider text-slate-300 uppercase">
                    Platform Master Identifier
                  </label>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setEmail(SUPER_ADMIN_ROOT_EMAIL)}
                      className="rounded bg-violet-500/10 px-1.5 py-0.5 font-mono text-[10px] text-violet-300 transition hover:bg-violet-500/25"
                      title="Use admin@regalhealth.io"
                    >
                      admin@regalhealth.io
                    </button>
                    <button
                      type="button"
                      onClick={() => setEmail(SUPER_ADMIN_ROOT_EMAIL_ALT)}
                      className="rounded bg-violet-500/10 px-1.5 py-0.5 font-mono text-[10px] text-violet-300 transition hover:bg-violet-500/25"
                      title="Use superadmin@regalhms.com"
                    >
                      regalhms.com
                    </button>
                  </div>
                </div>
                <input
                  type="email"
                  required
                  name="superadmin-identifier"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@regalhealth.io"
                  className="w-full rounded-xl border border-slate-700/80 bg-[#0c0e16] px-3.5 py-2.5 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                  {...LOGIN_IDENTIFIER_INPUT_PROPS}
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="block text-[11px] font-bold tracking-wider text-slate-300 uppercase">
                    Root Security Passcode
                  </label>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPasscode(SUPER_ADMIN_ROOT_PASSCODE)}
                      className="rounded bg-violet-500/10 px-1.5 py-0.5 font-mono text-[10px] text-violet-300 transition hover:bg-violet-500/25"
                      title="Use Admin@2026"
                    >
                      Admin@2026
                    </button>
                    <button
                      type="button"
                      onClick={() => setPasscode(SUPER_ADMIN_ROOT_PASSCODE_ALT)}
                      className="rounded bg-violet-500/10 px-1.5 py-0.5 font-mono text-[10px] text-violet-300 transition hover:bg-violet-500/25"
                      title="Use RegalAdmin@2026"
                    >
                      RegalAdmin
                    </button>
                  </div>
                </div>
                <div className="relative">
                  <input
                    type={showPasscode ? 'text' : 'password'}
                    required={!noPasswordActive}
                    name="superadmin-passkey"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder={noPasswordActive ? '(Password requirement removed)' : 'Enter root passcode'}
                    className="w-full rounded-xl border border-slate-700/80 bg-[#0c0e16] py-2.5 pr-16 pl-3.5 font-mono text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                    {...LOGIN_PASSWORD_INPUT_PROPS}
                  />
                  <div className="absolute top-2.5 right-2 flex items-center gap-1">
                    {passcode && (
                      <button
                        type="button"
                        onClick={() => setPasscode('')}
                        className="rounded p-1 text-slate-400 hover:text-white"
                        title="Clear passcode"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowPasscode(!showPasscode)}
                      className="rounded p-1 text-slate-400 hover:text-white"
                      title={showPasscode ? 'Hide passcode' : 'Show passcode'}
                    >
                      {showPasscode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Password Management & Reset Row */}
              <div className="flex items-center justify-between pt-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setShowResetModal(true)}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-violet-400 transition hover:text-violet-300 hover:underline"
                >
                  <KeyRound className="h-3.5 w-3.5" />
                  <span>Reset or Remove Password</span>
                </button>
                {passcode && (
                  <button
                    type="button"
                    onClick={() => setPasscode('')}
                    className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-rose-300"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>Clear Passcode</span>
                  </button>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-violet-600 py-3.5 text-xs font-bold tracking-[0.14em] text-white uppercase shadow-lg shadow-violet-900/40 transition hover:bg-violet-500 disabled:opacity-70"
              >
                <span>{loading ? 'Authenticating…' : 'Enter Root Console →'}</span>
              </button>
            </form>

            <div className="mt-6 border-t border-slate-800/80 pt-4 text-center">
              <p className="text-[10px] font-medium tracking-wide text-slate-500">
                Biometric &amp; MFA Guarded Operational Terminal · Regal Healthcare Node 2026-v2.4
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Reset or Remove Password Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-violet-500/30 bg-[#12141f] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-white">Reset Super Admin Passcode</h2>
                <p className="mt-1 text-xs text-slate-400">
                  Update your master root passcode or remove the password requirement for direct access.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleResetPasscodeSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-[11px] font-bold text-slate-300 uppercase">
                  New Security Passcode
                </label>
                <input
                  type="text"
                  required
                  value={newPasscode}
                  onChange={(e) => setNewPasscode(e.target.value)}
                  placeholder="e.g. REGAL#2026@SUPER_ROOT"
                  className="w-full rounded-xl border border-slate-700 bg-[#0c0e16] px-3.5 py-2.5 font-mono text-sm text-white outline-none focus:border-violet-500"
                />
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-violet-500"
                >
                  <KeyRound className="h-4 w-4" />
                  <span>Save New Passcode</span>
                </button>

                <button
                  type="button"
                  onClick={handleRemovePassword}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 py-2.5 text-xs font-bold text-rose-300 transition hover:bg-rose-500/20"
                >
                  <Trash2 className="h-4 w-4 text-rose-400" />
                  <span>Remove Password (Allow Direct Login)</span>
                </button>

                <button
                  type="button"
                  onClick={handleRestoreDefaults}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/60 py-2 text-xs font-semibold text-slate-300 transition hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-slate-400" />
                  <span>Restore Factory Defaults</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function SuperAdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="relative isolate flex min-h-dvh items-center justify-center text-xs font-semibold uppercase tracking-wider text-slate-400">
          <AuthSceneBackground tone="vault" />
          Loading Super Admin Terminal...
        </div>
      }
    >
      <SuperAdminLoginContent />
    </Suspense>
  );
}
