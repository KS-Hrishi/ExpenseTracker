import type { FinancialSummary, Transaction } from '@/types';
import { formatCurrency, formatDate, formatPercent, monthKeyToLabel } from './format';

interface ReportOptions {
  /** Month key "YYYY-MM" the report covers, or undefined for "all time". */
  monthKey?: string;
  summary: FinancialSummary;
  transactions: Transaction[];
}

/**
 * Generate and download a PDF monthly report. Uses jsPDF + autotable.
 *
 * jsPDF (and its html2canvas dependency) are heavy, so they are imported
 * dynamically — they only ship to the browser when the user actually exports
 * a report, keeping the initial bundle lean. Kept framework-agnostic so it can
 * be triggered from any component.
 */
export async function exportReportPDF({
  monthKey,
  summary,
  transactions,
}: ReportOptions): Promise<void> {
  const [{ default: jsPDF }, { default: autoTable }] = await Promise.all([
    import('jspdf'),
    import('jspdf-autotable'),
  ]);

  const doc = new jsPDF();
  const title = 'Expense Tracker Report';
  const period = monthKey ? monthKeyToLabel(monthKey) : 'All Time';

  // Header
  doc.setFontSize(18);
  doc.setTextColor(40, 40, 40);
  doc.text(title, 14, 20);

  doc.setFontSize(11);
  doc.setTextColor(110, 110, 110);
  doc.text(`Period: ${period}`, 14, 28);
  doc.text(`Generated: ${formatDate(new Date().toISOString().slice(0, 10))}`, 14, 34);

  // Summary block
  autoTable(doc, {
    startY: 42,
    head: [['Summary', 'Amount']],
    body: [
      ['Total Income', formatCurrency(summary.totalIncome)],
      ['Total Expenses', formatCurrency(summary.totalExpenses)],
      ['Balance', formatCurrency(summary.balance)],
      ['Savings Rate', formatPercent(summary.savingsRate)],
    ],
    theme: 'grid',
    headStyles: { fillColor: [79, 70, 229] },
    styles: { fontSize: 10 },
  });

  // Transactions table
  const afterSummaryY =
    (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable
      ?.finalY ?? 70;

  autoTable(doc, {
    startY: afterSummaryY + 8,
    head: [['Date', 'Type', 'Category', 'Description', 'Amount']],
    body: transactions.map((t) => [
      formatDate(t.date),
      t.type,
      t.category,
      t.description,
      formatCurrency(t.amount),
    ]),
    theme: 'striped',
    headStyles: { fillColor: [79, 70, 229] },
    styles: { fontSize: 9 },
    columnStyles: { 4: { halign: 'right' } },
  });

  const filename = `expense-report-${monthKey ?? 'all-time'}.pdf`;
  doc.save(filename);
}
