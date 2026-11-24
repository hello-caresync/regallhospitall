import type {
  NexoraServiceContext,
  SharedBillingItemInput,
  SharedInvoiceSummary,
} from '@nexora/types';
import type { ServiceResult } from '@nexora/types';
import { computeBillingLine, fail, ok, roundCurrency } from '@nexora/shared';

export interface BuildInvoiceInput {
  items: SharedBillingItemInput[];
  discount?: number;
}

export function buildInvoice(
  input: BuildInvoiceInput,
  ctx: NexoraServiceContext,
): ServiceResult<SharedInvoiceSummary> {
  if (!input.items.length) {
    return fail('At least one billing item is required', 'BILLING_EMPTY');
  }

  const lineItems = input.items.map(computeBillingLine);
  const subtotal = roundCurrency(
    lineItems.reduce((s, l) => s + l.baseCost * (l.quantity ?? 1), 0),
  );
  const totalGst = roundCurrency(
    lineItems.reduce((s, l) => {
      const qty = l.quantity ?? 1;
      return s + l.baseCost * qty * (l.gstPercent / 100);
    }, 0),
  );
  const discount = Math.max(0, input.discount ?? 0);
  const grandTotal = roundCurrency(subtotal + totalGst - discount);

  return ok({
    invoiceId: `INV-${ctx.correlationId}`,
    lineItems,
    subtotal,
    totalGst,
    grandTotal,
    currency: 'INR',
  });
}
