import type { Currency } from '@/types';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// 1200 -> '1,200 BAM'
export function formatAmount(amount: number, currency: Currency) {
  return `${amount.toLocaleString('en-US')} ${currency}`;
}

// a Date -> '24 Nov'
export function formatDate(date: Date) {
  return `${date.getDate()} ${MONTHS[date.getMonth()]}`;
}

// 14 -> '#014'
export function formatInvoiceNumber(number: number) {
  return `#${String(number).padStart(3, '0')}`;
}
