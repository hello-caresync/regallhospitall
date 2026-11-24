import type {
  NexoraServiceContext,
  SharedTransactionInput,
  SharedTransactionResult,
} from '@nexora/types';
import { generateCorrelationId } from '@nexora/shared';

import { buildInvoice } from '../services/billing';
import { processPayment } from '../services/payments';
import { applyInventoryUpdates } from '../services/inventory';
import { writeAuditLog } from '../services/audit';

export async function processSharedTransaction(
  input: SharedTransactionInput,
  ctx: NexoraServiceContext,
): Promise<SharedTransactionResult> {
  const correlationId = ctx.correlationId || generateCorrelationId('txn');
  const transactionId = `TXN-${correlationId}`;
  const scopedCtx = { ...ctx, correlationId };

  const billingResult = buildInvoice({ items: input.billingItems }, scopedCtx);
  if (!billingResult.ok) {
    return { success: false, transactionId, correlationId, stage: 'billing', errors: [billingResult.error] };
  }

  const invoice = billingResult.data;
  const paymentResult = await processPayment(
    {
      invoiceId: invoice.invoiceId,
      amount: input.paymentAmount ?? invoice.grandTotal,
      method: input.paymentMethod ?? 'cash',
    },
    scopedCtx,
  );

  if (!paymentResult.ok) {
    return {
      success: false,
      transactionId,
      correlationId,
      stage: 'payment',
      errors: [paymentResult.error],
      partial: {
        invoice: {
          invoiceId: invoice.invoiceId,
          grandTotal: invoice.grandTotal,
          lineCount: invoice.lineItems.length,
        },
      },
    };
  }

  const inventoryResult = await applyInventoryUpdates(
    input.inventoryUpdates ?? [],
    scopedCtx,
  );

  if (!inventoryResult.ok) {
    return {
      success: false,
      transactionId,
      correlationId,
      stage: 'inventory',
      errors: [inventoryResult.error],
      partial: {
        invoice: {
          invoiceId: invoice.invoiceId,
          grandTotal: invoice.grandTotal,
          lineCount: invoice.lineItems.length,
        },
        payment: paymentResult.data,
      },
    };
  }

  const auditResult = await writeAuditLog(
    {
      action: 'SHARED_TRANSACTION_COMPLETED',
      component: input.originatingModule,
      impactValue: invoice.grandTotal,
      payload: {
        transactionId,
        sourceType: input.sourceType,
        sourceId: input.sourceId,
        patientId: input.patientId,
        invoiceId: invoice.invoiceId,
        paymentId: paymentResult.data.paymentId,
        inventoryApplied: inventoryResult.data.length,
      },
    },
    scopedCtx,
  );

  if (!auditResult.ok) {
    return {
      success: false,
      transactionId,
      correlationId,
      stage: 'audit',
      errors: [auditResult.error],
      partial: {
        invoice: {
          invoiceId: invoice.invoiceId,
          grandTotal: invoice.grandTotal,
          lineCount: invoice.lineItems.length,
        },
        payment: paymentResult.data,
        inventory: {
          applied: inventoryResult.data.length,
          results: inventoryResult.data.map((r) => ({
            sku: r.sku,
            batch: r.batch,
            newQuantity: r.newQuantity,
          })),
        },
      },
    };
  }

  return {
    success: true,
    transactionId,
    correlationId,
    invoice: {
      invoiceId: invoice.invoiceId,
      grandTotal: invoice.grandTotal,
      lineCount: invoice.lineItems.length,
    },
    payment: paymentResult.data,
    inventory: {
      applied: inventoryResult.data.length,
      results: inventoryResult.data.map((r) => ({
        sku: r.sku,
        batch: r.batch,
        newQuantity: r.newQuantity,
      })),
    },
    audit: auditResult.data,
  };
}
