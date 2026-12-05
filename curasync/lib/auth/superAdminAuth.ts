/** Canonical Super Admin root operator credentials. */
export const SUPER_ADMIN_ROOT_EMAIL = 'admin@regalhealth.io';
export const SUPER_ADMIN_ROOT_EMAIL_ALT = 'superadmin@regalhms.com';
export const SUPER_ADMIN_ROOT_EMAILS = [
  SUPER_ADMIN_ROOT_EMAIL,
  SUPER_ADMIN_ROOT_EMAIL_ALT,
  'admin@regalhms.com',
  'platform.root@regalhealth.io',
  'superadmin@regalhealth.io',
  'platform.root@regalhms.com',
];

export const SUPER_ADMIN_ROOT_PASSCODE = 'Admin@2026';
export const SUPER_ADMIN_ROOT_PASSCODE_ALT = 'RegalAdmin@2026';
export const SUPER_ADMIN_ROOT_PASSCODES = [
  SUPER_ADMIN_ROOT_PASSCODE,
  SUPER_ADMIN_ROOT_PASSCODE_ALT,
  'CURA#2026@ROOT_VAULT',
  'REGAL#2026@SUPER_ROOT',
  'ROOT#2026',
];

export const SUPER_ADMIN_FACILITY_NODE = 'HOSP-01';
export const SUPER_ADMIN_DEFAULT_PORTAL = '/super-vault-access/';
export const SUPER_ADMIN_LOGIN_PATH = '/superadmin/login';

export function normalizeSuperAdminRoutePath(path: string): string {
  const withoutQuery = path.split('?')[0] ?? path;
  if (withoutQuery.length > 1 && withoutQuery.endsWith('/')) {
    return withoutQuery.slice(0, -1);
  }
  return withoutQuery || '/';
}

/** Disable Next.js RSC prefetch for routes that fail Turbopack background fetch. */
export function shouldDisableSuperAdminLinkPrefetch(href: string): boolean {
  const path = normalizeSuperAdminRoutePath(href);
  return (
    path === SUPER_ADMIN_LOGIN_PATH ||
    path.startsWith(`${SUPER_ADMIN_LOGIN_PATH}/`) ||
    path === '/super-vault-access' ||
    path.startsWith('/super-vault-access/')
  );
}

/** Full-page navigation — avoids fetchServerResponse / navigateToUnknownRoute prefetch errors. */
export function hardNavigateSuperAdminRoute(path: string): void {
  if (typeof window === 'undefined') return;
  window.location.href = path.startsWith('/') ? path : `/${path}`;
}

export const SUPER_ADMIN_INVALID_CREDENTIALS_MESSAGE = 'Invalid email or passcode.';

/** True when a `hospital_staff` row represents the global platform root — not local hospital staff. */
export function isGlobalSuperAdminStaffRecord(row: {
  email?: string | null;
  role?: string | null;
  staff_type?: string | null;
  staff_id_code?: string | null;
}): boolean {
  const role = String(row.role ?? row.staff_type ?? '')
    .trim()
    .toUpperCase()
    .replace(/\s+/g, '_');

  if (
    role === 'SUPER_ADMIN' ||
    role === 'SUPERADMIN' ||
    role.includes('SUPER_ADMIN') ||
    role.includes('SUPERADMIN')
  ) {
    return true;
  }

  const staffCode = String(row.staff_id_code ?? '').trim().toUpperCase();
  if (staffCode === 'SUPER-ROOT' || staffCode.startsWith('PLATFORM-ROOT')) {
    return true;
  }

  // If the row is explicitly a local hospital role (e.g. Admin, Doctor, Nurse),
  // do not block it from hospital portal login even if the email matches a root alias.
  if (role && ['ADMIN', 'DOCTOR', 'NURSE', 'STAFF', 'PHARMACIST', 'RECEPTIONIST'].includes(role)) {
    return false;
  }

  const email = normalizeSuperAdminEmail(row.email);
  return isRootMasterEmail(email);
}

export type SuperAdminSessionPayload = {
  email: string;
  role: 'super_admin';
  accessLevel: 'level_0_root';
  facility_node: string;
  token: string;
  authenticatedAt: string;
  portal_access: string;
};

export function normalizeSuperAdminEmail(value?: string | null): string {
  return String(value ?? '').trim().toLowerCase();
}

export function normalizeSuperAdminPasscode(value?: string | null): string {
  return String(value ?? '').trim();
}

export function getCustomSuperAdminPasscode(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('curasync_superadmin_custom_passcode');
}

export function isPasswordRequirementRemoved(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem('curasync_superadmin_no_password') === 'true';
}

export function resetSuperAdminPasscode(newPasscode: string): boolean {
  if (typeof window === 'undefined') return false;
  const clean = normalizeSuperAdminPasscode(newPasscode);
  if (!clean) return false;
  localStorage.setItem('curasync_superadmin_custom_passcode', clean);
  localStorage.removeItem('curasync_superadmin_no_password');
  return true;
}

export function removeSuperAdminPasswordRequirement(): boolean {
  if (typeof window === 'undefined') return false;
  localStorage.setItem('curasync_superadmin_no_password', 'true');
  localStorage.removeItem('curasync_superadmin_custom_passcode');
  return true;
}

export function restoreDefaultSuperAdminPasscode(): boolean {
  if (typeof window === 'undefined') return false;
  localStorage.removeItem('curasync_superadmin_custom_passcode');
  localStorage.removeItem('curasync_superadmin_no_password');
  return true;
}

export function isRootMasterEmail(email?: string | null): boolean {
  const clean = normalizeSuperAdminEmail(email);
  if (!clean) return false;
  if (SUPER_ADMIN_ROOT_EMAILS.includes(clean)) return true;
  if (typeof window !== 'undefined') {
    const custom = localStorage.getItem('curasync_superadmin_custom_email');
    if (custom && clean === normalizeSuperAdminEmail(custom)) return true;
  }
  return false;
}

export function isRootMasterPasscode(passcode: string): boolean {
  if (isPasswordRequirementRemoved()) return true;

  const clean = normalizeSuperAdminPasscode(passcode);
  const customPass = getCustomSuperAdminPasscode();
  if (customPass && clean === normalizeSuperAdminPasscode(customPass)) {
    return true;
  }

  return SUPER_ADMIN_ROOT_PASSCODES.includes(clean);
}

export function isRootMasterCredentials(email: string, passcode: string): boolean {
  const normalizedEmail = normalizeSuperAdminEmail(email);
  if (!normalizedEmail) return false;
  if (!isRootMasterEmail(normalizedEmail)) return false;
  return isRootMasterPasscode(passcode);
}

/** Match either standard canonical credentials or configured reset credentials. */
export function verifySuperAdminCredentials(email: string, passcode: string): boolean {
  return isRootMasterCredentials(email, passcode);
}

export function createSuperAdminSessionToken(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `sa_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
}

export function buildSuperAdminSessionPayload(
  email: string,
  token: string,
  portalAccess = SUPER_ADMIN_DEFAULT_PORTAL,
): SuperAdminSessionPayload {
  return {
    email: normalizeSuperAdminEmail(email),
    role: 'super_admin',
    accessLevel: 'level_0_root',
    facility_node: SUPER_ADMIN_FACILITY_NODE,
    token,
    authenticatedAt: new Date().toISOString(),
    portal_access: portalAccess,
  };
}

export const SUPER_ADMIN_SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

/** sessionStorage bridge: login page → vault auto-unlock after full-page redirect */
export const SUPER_ADMIN_GATEWAY_FLAG = 'curasync_super_admin_gateway_ok';

export function buildSuperAdminCookieAttributes(): string {
  const secure =
    typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : '';
  return `path=/; max-age=${SUPER_ADMIN_SESSION_MAX_AGE_SECONDS}; SameSite=Lax${secure}`;
}

export function markSuperAdminGatewayComplete(): void {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem(SUPER_ADMIN_GATEWAY_FLAG, '1');
}

export function consumeSuperAdminGatewayFlag(): boolean {
  if (typeof window === 'undefined') return false;
  if (sessionStorage.getItem(SUPER_ADMIN_GATEWAY_FLAG) !== '1') return false;
  sessionStorage.removeItem(SUPER_ADMIN_GATEWAY_FLAG);
  return true;
}

/** Persist root session, mark gateway complete, redirect to vault. */
export function completeRootSuperAdminGatewayLogin(email = SUPER_ADMIN_ROOT_EMAIL): void {
  persistRootMasterSuperAdminGatewaySession(email);
  markSuperAdminGatewayComplete();
  redirectToSuperAdminVault();
}

export type SuperAdminGatewaySession = {
  email: string;
  role: 'SUPER_ADMIN' | 'super_admin';
  authenticated_at: string;
  token?: string;
  facility_node?: string;
  portal_access?: string;
};

export function buildSuperAdminGatewaySession(
  email: string,
  token?: string,
  portalAccess = '/super-admin/dashboard',
): SuperAdminGatewaySession {
  return {
    email: normalizeSuperAdminEmail(email),
    role: 'SUPER_ADMIN',
    authenticated_at: new Date().toISOString(),
    token,
    facility_node: SUPER_ADMIN_FACILITY_NODE,
    portal_access: portalAccess,
  };
}

export type RootMasterGatewaySession = {
  id: string;
  email: string;
  role: 'SUPER_ADMIN';
  name: string;
  authenticated_at: string;
};

/** Immediate client-side root gateway unlock — no API round-trip required. */
export function persistRootMasterSuperAdminGatewaySession(email: string): RootMasterGatewaySession {
  const sessionObj: RootMasterGatewaySession = {
    id: 'SUPER-ADMIN-ROOT',
    email: normalizeSuperAdminEmail(email),
    role: 'SUPER_ADMIN',
    name: 'Platform Root Super Admin',
    authenticated_at: new Date().toISOString(),
  };

  if (typeof window === 'undefined') return sessionObj;

  const serialized = JSON.stringify(sessionObj);
  const attrs = buildSuperAdminCookieAttributes();

  document.cookie = `super_admin_session=${encodeURIComponent(serialized)}; ${attrs}`;
  document.cookie = `platform_root=true; ${attrs}`;
  document.cookie = `hospital_session=${encodeURIComponent(serialized)}; ${attrs}`;
  document.cookie = `regal_role=super_admin; ${attrs}`;
  document.cookie = `auth-token=root-token; ${attrs}`;

  localStorage.setItem('super_admin_session', serialized);
  localStorage.setItem('hospital_session', serialized);
  localStorage.setItem('platform_root_unlocked', 'true');
  localStorage.setItem('isAuthenticated', 'true');
  localStorage.setItem('userRole', 'SUPER_ADMIN');

  return sessionObj;
}

/** Hard redirect target for root super-admin login on Cloudflare Pages. */
export const SUPER_ADMIN_VAULT_LOGIN_REDIRECT = '/super-vault-access/';

export function redirectToSuperAdminVault(): void {
  if (typeof window === 'undefined') return;
  window.location.href = SUPER_ADMIN_VAULT_LOGIN_REDIRECT;
}

function readBrowserCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

/** Detect an active platform root session from cookies or localStorage. */
export function hasPlatformRootBrowserSession(): boolean {
  if (typeof window === 'undefined') return false;

  if (localStorage.getItem('platform_root_unlocked') === 'true') return true;
  if (readBrowserCookie('platform_root') === 'true') return true;

  const rawSession =
    localStorage.getItem('super_admin_session') ?? readBrowserCookie('super_admin_session');

  if (!rawSession) return false;

  try {
    const parsed = JSON.parse(rawSession) as { email?: string };
    return isRootMasterEmail(parsed.email ?? '');
  } catch {
    return SUPER_ADMIN_ROOT_EMAILS.some((e) => rawSession.toLowerCase().includes(e));
  }
}

export function persistSuperAdminClientSession(
  session: SuperAdminSessionPayload,
): void {
  if (typeof window === 'undefined') return;

  const serialized = JSON.stringify(session);
  const gatewaySession = buildSuperAdminGatewaySession(
    session.email,
    session.token,
    session.portal_access,
  );
  const gatewaySerialized = JSON.stringify(gatewaySession);

  localStorage.setItem('super_admin_session', gatewaySerialized);
  localStorage.setItem('nexora_superadmin_session', serialized);
  localStorage.setItem('curasync_superadmin_session', serialized);

  const attrs = buildSuperAdminCookieAttributes();
  document.cookie = `regal_role=super_admin; ${attrs}`;
  document.cookie = `platform_root=true; ${attrs}`;
  document.cookie = `super_admin_session=${encodeURIComponent(gatewaySerialized)}; ${attrs}`;
  document.cookie = `nexora_superadmin_session=${encodeURIComponent(serialized)}; ${attrs}`;
  document.cookie = `curasync_superadmin_session=${encodeURIComponent(serialized)}; ${attrs}`;
  document.cookie = `auth-token=${encodeURIComponent(session.token)}; ${attrs}`;
}

/** Persist a delegated super-admin session from hospital_staff credential rows. */
export function persistDelegatedSuperAdminSession(staff: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;

  const email = normalizeSuperAdminEmail(String(staff.email ?? ''));
  const token = createSuperAdminSessionToken();
  const gatewaySession = {
    ...staff,
    email,
    role: 'SUPER_ADMIN',
    authenticated_at: new Date().toISOString(),
    token,
  };
  const gatewaySerialized = JSON.stringify(gatewaySession);
  const attrs = buildSuperAdminCookieAttributes();

  localStorage.setItem('super_admin_session', gatewaySerialized);
  document.cookie = `platform_root=true; ${attrs}`;
  document.cookie = `super_admin_session=${encodeURIComponent(gatewaySerialized)}; ${attrs}`;
  document.cookie = `regal_role=super_admin; ${attrs}`;
  document.cookie = `nexora_superadmin_session=${encodeURIComponent(token)}; ${attrs}`;
  document.cookie = `auth-token=${encodeURIComponent(token)}; ${attrs}`;
}
