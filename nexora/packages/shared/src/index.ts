import type { ServiceResult } from '@nexora/types';
import type { SharedBillingItem, SharedBillingItemInput } from '@nexora/types';

export function ok<T>(data: T): ServiceResult<T> {
  return { ok: true, data };
}

export function fail<T>(error: string, code?: string): ServiceResult<T> {
  return { ok: false, error, code };
}

export function generateCorrelationId(prefix = 'nxr'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function roundCurrency(n: number): number {
  return Math.round(n * 100) / 100;
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function computeBillingLine(item: SharedBillingItemInput): SharedBillingItem {
  const qty = item.quantity ?? 1;
  const subtotal = item.baseCost * qty;
  const gstAmount = subtotal * (item.gstPercent / 100);
  return {
    itemDescription: item.itemDescription,
    baseCost: item.baseCost,
    gstPercent: item.gstPercent,
    quantity: qty,
    lineId: item.lineId,
    total: roundCurrency(subtotal + gstAmount),
  };
}

export function generateConfigId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}`;
}

/** Default Nexora tenant for single-site deployments */
export const DEFAULT_TENANT_ID = 'tenant-nexora-001';

/** App dev ports registry */
export const APP_PORTS: Record<string, number> = {
  hospital: 3000,
  doctor: 3001,
  patient: 3002,
  vendor: 3003,
  manager: 3004,
};
