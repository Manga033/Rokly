export type Currency = 'BAM' | 'EUR' | 'USD';

export type PaymentTerms = 7 | 14 | 30;

export type Invoice = {
  id: string;
  number: number;
  client: string;
  amount: number;
  currency: Currency;
  issueDate: string; // '2026-11-02'
  paymentTerms: PaymentTerms;
  paidDate?: string;
  notes?: string;
  photoUri?: string;
};

export type InvoiceStatus = 'paid' | 'overdue' | 'unpaid';

export type InvoiceFilter = 'all' | InvoiceStatus;
