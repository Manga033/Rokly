import type { Invoice, InvoiceStatus } from '@/types';

const DAY_IN_MS = 24 * 60 * 60 * 1000;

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
