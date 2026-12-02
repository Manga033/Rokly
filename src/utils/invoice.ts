import type { Currency, Invoice, InvoiceFilter, InvoiceStatus } from '@/types';

const DAY_IN_MS = 24 * 60 * 60 * 1000;

export type InvoiceSection = {
  title: string;
  data: Invoice[];
};

const SECTION_TITLES = { overdue: 'Overdue', unpaid: 'Unpaid', paid: 'Paid' };

// '2026-11-02' -> a Date at midnight in the phone's time zone
export function parseDate(value: string) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function getDueDate(invoice: Invoice) {
  const dueDate = parseDate(invoice.issueDate);
  dueDate.setDate(dueDate.getDate() + invoice.paymentTerms);
  return dueDate;
}

// More than 0: days left until the due date. Less than 0: days late.
export function getDaysLeft(invoice: Invoice, today = new Date()) {
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const difference = getDueDate(invoice).getTime() - startOfToday.getTime();
  // round, because a day can have 23 or 25 hours when the clocks change
  return Math.round(difference / DAY_IN_MS);
}

export function getStatus(invoice: Invoice, today = new Date()): InvoiceStatus {
  if (invoice.paidDate) {
    return 'paid';
  }
  return getDaysLeft(invoice, today) < 0 ? 'overdue' : 'unpaid';
}

export function getStatusLabel(invoice: Invoice, today = new Date()) {
  if (invoice.paidDate) {
    return 'Paid';
  }

  const days = getDaysLeft(invoice, today);
  if (days === 0) {
    return 'Due today';
  }
  if (days < 0) {
    return days === -1 ? '1 day late' : `${-days} days late`;
  }
  return days === 1 ? 'in 1 day' : `in ${days} days`;
}

// Groups the list for the SectionList: overdue first, then unpaid, then paid.
// With a filter only that group is shown, and empty groups are left out.
export function groupByStatus(invoices: Invoice[], filter: InvoiceFilter): InvoiceSection[] {
  const statuses: InvoiceStatus[] = filter === 'all' ? ['overdue', 'unpaid', 'paid'] : [filter];

  return statuses
    .map((status) => {
      // filter makes a new array, so sorting it does not change the list in state
      const data = invoices.filter((invoice) => getStatus(invoice) === status);
      if (status === 'paid') {
        // last paid first ('2026-11-20' style dates sort correctly as text)
        data.sort((a, b) => (b.paidDate ?? '').localeCompare(a.paidDate ?? ''));
      } else {
        // earliest due date first, so the most urgent invoice is on top
        data.sort((a, b) => getDueDate(a).getTime() - getDueDate(b).getTime());
      }
      return { title: SECTION_TITLES[status], data };
    })
    .filter((section) => section.data.length > 0);
}

export type Total = {
  amount: number;
  count: number;
};

function sum(invoices: Invoice[]): Total {
  const amount = invoices.reduce((total, invoice) => total + invoice.amount, 0);
  return { amount, count: invoices.length };
}

// Totals for the dashboard in one currency (amounts in different currencies cannot be added up)
export function getTotals(invoices: Invoice[], currency: Currency) {
  const inCurrency = invoices.filter((invoice) => invoice.currency === currency);

  return {
    outstanding: sum(inCurrency.filter((invoice) => getStatus(invoice) !== 'paid')),
    overdue: sum(inCurrency.filter((invoice) => getStatus(invoice) === 'overdue')),
    paid: sum(inCurrency.filter((invoice) => getStatus(invoice) === 'paid')),
  };
}

// Overdue invoices and invoices due in the next 7 days, most urgent first
export function getNeedsAttention(invoices: Invoice[]) {
  return invoices
    .filter((invoice) => !invoice.paidDate && getDaysLeft(invoice) <= 7)
    .sort((a, b) => getDueDate(a).getTime() - getDueDate(b).getTime());
}
