const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Same email always returns the same passcode.
 * name.surname@hospital.com → HOSP#NAMESURNAME@2026
 */
export function generatePasscodeFromEmail(email: string): string | null {
  const trimmed = email.trim().toLowerCase();
  if (!EMAIL_PATTERN.test(trimmed)) return null;

  const local = trimmed.slice(0, trimmed.indexOf('@')).replace(/[^a-z0-9]/g, '');
  if (local.length < 2) return null;

  return `HOSP#${local.slice(0, 24).toUpperCase()}@2026`;
}
