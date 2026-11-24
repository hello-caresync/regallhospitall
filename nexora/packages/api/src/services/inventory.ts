import { SUPABASE_TABLES } from '@nexora/types';
import type {
  NexoraServiceContext,
  SharedInventoryApplyResult,
  SharedInventoryUpdate,
} from '@nexora/types';
import type { ServiceResult } from '@nexora/types';
import { fail, ok } from '@nexora/shared';

const mockStockLedger = new Map<string, number>();

function stockKey(sku: string, batch: string): string {
  return `${sku}::${batch}`;
}

export async function applyInventoryUpdates(
  updates: SharedInventoryUpdate[],
  ctx: NexoraServiceContext,
): Promise<ServiceResult<SharedInventoryApplyResult[]>> {
  if (!updates.length) return ok([]);

  const results: SharedInventoryApplyResult[] = [];

  for (const update of updates) {
    if (update.quantityChange === 0) {
      return fail(`Zero quantity change for SKU ${update.sku}`, 'INV_ZERO_DELTA');
    }

    const key = stockKey(update.sku, update.batch);
    const previousQuantity = mockStockLedger.get(key) ?? 100;
    const newQuantity = previousQuantity + update.quantityChange;

    if (newQuantity < 0) {
      return fail(
        `Insufficient stock for SKU ${update.sku} batch ${update.batch}`,
        'INV_INSUFFICIENT',
      );
    }

    mockStockLedger.set(key, newQuantity);
    results.push({
      sku: update.sku,
      batch: update.batch,
      previousQuantity,
      newQuantity,
      appliedChange: update.quantityChange,
    });

    if (ctx.supabase) {
      await ctx.supabase.from(SUPABASE_TABLES.inventoryLedger).insert({
        sku: update.sku,
        batch: update.batch,
        quantity_change: update.quantityChange,
        triggering_module: update.triggeringModule,
        reference_id: update.referenceId,
        tenant_id: ctx.tenantId,
        correlation_id: ctx.correlationId,
      });
    }
  }

  return ok(results);
}
