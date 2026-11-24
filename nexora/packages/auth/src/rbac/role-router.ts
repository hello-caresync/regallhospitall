import type { NexoraAppRole } from '../types/nexora-session';

export type AppOriginConfig = {
  dev: string;
  prod: string;
  defaultPath: string;
};

/** Role → multi-app origin map (local dev ports + production subdomains) */
export const ROLE_APP_ORIGINS: Record<NexoraAppRole, AppOriginConfig> = {
  hospital: {
    dev: 'http://localhost:3000',
    prod: 'https://hospital.nexora.com',
    defaultPath: '/dashboard',
  },
  doctor: {
    dev: 'http://localhost:3001',
    prod: 'https://doctor.nexora.com',
    defaultPath: '/',
  },
  patient: {
    dev: 'http://localhost:3002',
    prod: 'https://patient.nexora.com',
    defaultPath: '/',
  },
  vendor: {
    dev: 'http://localhost:3003',
    prod: 'https://vendor.nexora.com',
    defaultPath: '/',
  },
  manager: {
    dev: 'http://localhost:3004',
    prod: 'https://manager.nexora.com',
    defaultPath: '/',
  },
};

const ALLOWED_ORIGINS_ENV = 'NEXORA_ALLOWED_ORIGINS';

function isProduction(): boolean {
  return process.env.NODE_ENV === 'production';
}

/** Resolve base origin for a role (dev vs prod) */
export function resolveAppOriginForRole(role: NexoraAppRole): string {
  const config = ROLE_APP_ORIGINS[role] ?? ROLE_APP_ORIGINS.hospital;
  return isProduction() ? config.prod : config.dev;
}

/** Full post-login destination URL for cross-app routing */
export function resolvePostLoginDestination(
  role: NexoraAppRole,
  pathOverride?: string,
): string {
  const config = ROLE_APP_ORIGINS[role] ?? ROLE_APP_ORIGINS.hospital;
  const origin = isProduction() ? config.prod : config.dev;
  const path = pathOverride ?? config.defaultPath;
  return `${origin}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Same-origin relative route when staying inside a unified deployment */
export function resolveInAppRouteForRole(role: NexoraAppRole): string {
  switch (role) {
    case 'doctor':
      return '/';
    case 'patient':
      return '/patient';
    case 'vendor':
      return '/vendor/secure-hub';
    case 'manager':
      return '/dashboard/analytics';
    case 'hospital':
    default:
      return '/dashboard';
  }
}

/** Build allowlist from env + known Nexora origins — prevents open-redirect XSS/leaks */
export function getAllowedRedirectOrigins(): string[] {
  const fromEnv = process.env[ALLOWED_ORIGINS_ENV];
  const extras = fromEnv ? fromEnv.split(',').map((s) => s.trim()).filter(Boolean) : [];
  const known = Object.values(ROLE_APP_ORIGINS).flatMap((c) => [c.dev, c.prod]);
  return [...new Set([...known, ...extras])];
}

export function isAllowedRedirectUrl(target: string): boolean {
  try {
    const url = new URL(target);
    const allowed = getAllowedRedirectOrigins();
    return allowed.some((origin) => {
      const o = new URL(origin);
      return o.origin === url.origin;
    });
  } catch {
    return false;
  }
}

/** Sanitize redirect — returns safe URL or role default */
export function sanitizeRedirectUrl(
  candidate: string | null | undefined,
  role: NexoraAppRole,
): string {
  if (candidate && isAllowedRedirectUrl(candidate)) {
    return candidate;
  }
  return resolvePostLoginDestination(role);
}
