import type { Invoice } from '@/types';
import { invoices } from './invoices';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// A fake server until Supabase in Week 13: it takes time, it can fail,
// and the list it returns can be empty.
export async function fetchInvoices(options: { fail?: boolean } = {}): Promise<Invoice[]> {
  await wait(800);
  if (options.fail) {
    throw new Error('Could not load invoices');
  }
  return invoices;
}

// one invoice by its id, or undefined when there is none (an old or wrong link)
export function getInvoice(id: string) {
  return invoices.find((invoice) => invoice.id === id);
}
