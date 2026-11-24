import type { SharedTransactionInput, SharedTransactionResult } from '@nexora/types';

export async function postSharedTransaction(
  baseUrl: string,
  payload: SharedTransactionInput & {
    actorUserId: string;
    tenantId: string;
    sourceApp: string;
  },
): Promise<SharedTransactionResult | { success: false; errors: string[] }> {
  const res = await fetch(`${baseUrl}/api/shared/transactions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}
