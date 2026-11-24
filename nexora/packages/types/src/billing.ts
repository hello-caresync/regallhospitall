export interface SharedBillingItem {
  itemDescription: string;
  baseCost: number;
  gstPercent: number;
  total: number;
  lineId?: string;
  quantity?: number;
}

export type SharedBillingItemInput = Omit<SharedBillingItem, 'total'> & {
  quantity?: number;
};

export interface SharedInvoiceSummary {
  invoiceId: string;
  lineItems: SharedBillingItem[];
  subtotal: number;
  totalGst: number;
  grandTotal: number;
  currency: 'INR';
}
