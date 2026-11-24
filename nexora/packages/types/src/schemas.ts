import type { SupabaseClient } from '@supabase/supabase-js';

import type { NexoraAppId } from './common';
import type { SharedBillingItemInput } from './billing';
import type { SharedInventoryUpdate } from './inventory';
import type { NexoraModule } from './common';

export type SharedTransactionSourceType = 'appointment' | 'order';

export interface SharedTransactionInput {
  sourceType: SharedTransactionSourceType;
  sourceId: string;
  patientId?: string;
  originatingModule: NexoraModule;
  billingItems: SharedBillingItemInput[];
  inventoryUpdates?: SharedInventoryUpdate[];
  paymentMethod?: 'cash' | 'upi' | 'card' | 'insurance' | 'corporate';
  paymentAmount?: number;
}

export interface SharedPaymentRecord {
  paymentId: string;
  status: 'captured' | 'failed' | 'pending';
  amount: number;
  method: NonNullable<SharedTransactionInput['paymentMethod']>;
  capturedAt: string;
}

export interface SharedAuditFootprint {
  auditId: string;
  immutableHash: string;
  recordedAt: string;
  action: string;
  payloadSummary: string;
}

export interface SharedTransactionSuccess {
  success: true;
  transactionId: string;
  correlationId: string;
  invoice: { invoiceId: string; grandTotal: number; lineCount: number };
  payment: SharedPaymentRecord;
  inventory: {
    applied: number;
    results: { sku: string; batch: string; newQuantity: number }[];
  };
  audit: SharedAuditFootprint;
}

export interface SharedTransactionFailure {
  success: false;
  transactionId: string;
  correlationId: string;
  stage: 'billing' | 'payment' | 'inventory' | 'audit';
  errors: string[];
  partial?: Partial<Omit<SharedTransactionSuccess, 'success'>>;
}

export type SharedTransactionResult = SharedTransactionSuccess | SharedTransactionFailure;

export interface NexoraServiceContext {
  actorUserId: string;
  tenantId: string;
  sourceApp: NexoraAppId;
  correlationId: string;
  supabase?: SupabaseClient;
}

export type NexoraServiceContextInput = Pick<
  NexoraServiceContext,
  'actorUserId' | 'tenantId' | 'sourceApp'
> &
  Partial<Pick<NexoraServiceContext, 'correlationId' | 'supabase'>>;

export interface AuthSession {
  userId: string;
  role: string;
  tenantId: string;
}

export type PermissionKey =
  | 'readEmr'
  | 'writePrescriptions'
  | 'overrideInvoices'
  | 'manageInventory'
  | 'approvePurchaseOrders'
  | 'accessAuditLogs';

export interface RolePermissionMap {
  [roleId: string]: Record<PermissionKey, boolean>;
}
