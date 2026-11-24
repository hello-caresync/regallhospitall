import type { NexoraModule } from './common';

export interface SharedInventoryUpdate {
  sku: string;
  batch: string;
  quantityChange: number;
  triggeringModule: NexoraModule;
  referenceId?: string;
  reason?: string;
}

export interface SharedInventoryApplyResult {
  sku: string;
  batch: string;
  previousQuantity: number;
  newQuantity: number;
  appliedChange: number;
}
