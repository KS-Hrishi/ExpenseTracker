import type { Transaction } from '@/types';
import { formatDate } from './format';

/** Escape a single CSV field (wrap in quotes, double internal quotes). */
function escapeField(value: string | number): string {
  const str = String(value);
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/** Build a CSV string from a list of transactions. */
export function transactionsToCSV(transactions: Transaction[]): string {
  const headers = ['Date', 'Type', 'Category', 'Description', 'Amount'];
  const rows = transactions.map((t) =>
    [
      formatDate(t.date),
      t.type,
      t.category,
      t.description,
      t.amount.toFixed(2),
    ]
      .map(escapeField)
      .join(','),
  );
  return [headers.join(','), ...rows].join('\n');
}

/** Trigger a browser download of a text blob. */
export function downloadFile(
  content: string,
  filename: string,
  mimeType = 'text/csv;charset=utf-8;',
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/** Convenience: export transactions directly to a downloaded CSV file. */
export function exportTransactionsCSV(
  transactions: Transaction[],
  filename = 'transactions.csv',
): void {
  downloadFile(transactionsToCSV(transactions), filename);
}
