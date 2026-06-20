import { useMemo, useState } from 'react';
import { Download, FileText, Calendar } from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/context/ToastContext';
import {
  computeSummary,
  monthKeyOf,
  transactionsInMonth,
} from '@/utils/calculations';
import { exportTransactionsCSV } from '@/utils/csv';
import { exportReportPDF } from '@/utils/pdf';
import { formatCurrency, formatPercent, monthKeyToLabel } from '@/utils/format';

/** Reports page: monthly summary + CSV / PDF export. */
export function Reports() {
  const { transactions } = useApp();
  const { notify } = useToast();

  // Build the list of months that actually have transactions, plus "all time".
  const monthOptions = useMemo(() => {
    const keys = Array.from(new Set(transactions.map((t) => monthKeyOf(t.date)))).sort(
      (a, b) => b.localeCompare(a),
    );
    return [
      { label: 'All time', value: 'all' },
      ...keys.map((k) => ({ label: monthKeyToLabel(k), value: k })),
    ];
  }, [transactions]);

  const [period, setPeriod] = useState('all');

  const scoped = useMemo(
    () => (period === 'all' ? transactions : transactionsInMonth(transactions, period)),
    [transactions, period],
  );

  const summary = useMemo(() => computeSummary(scoped), [scoped]);

  const handleCSV = () => {
    if (scoped.length === 0) {
      notify('No transactions to export for this period.', 'warning');
      return;
    }
    exportTransactionsCSV(
      scoped,
      `transactions-${period === 'all' ? 'all-time' : period}.csv`,
    );
    notify('CSV downloaded', 'success');
  };

  const handlePDF = async () => {
    if (scoped.length === 0) {
      notify('No transactions to export for this period.', 'warning');
      return;
    }
    try {
      await exportReportPDF({
        monthKey: period === 'all' ? undefined : period,
        summary,
        transactions: scoped,
      });
      notify('PDF report generated', 'success');
    } catch {
      notify('Could not generate the PDF. Please try again.', 'error');
    }
  };

  const stats = [
    { label: 'Total Income', value: formatCurrency(summary.totalIncome), tone: 'text-green-600 dark:text-green-400' },
    { label: 'Total Expenses', value: formatCurrency(summary.totalExpenses), tone: 'text-red-600 dark:text-red-400' },
    { label: 'Balance', value: formatCurrency(summary.balance), tone: 'text-brand-600 dark:text-brand-400' },
    { label: 'Savings Rate', value: formatPercent(summary.savingsRate), tone: 'text-teal-600 dark:text-teal-400' },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader
          title={
            <span className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-brand-500" /> Report Period
            </span>
          }
          subtitle="Choose a month or view all-time totals"
        />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="sm:max-w-xs sm:flex-1">
            <Select
              name="period"
              label="Period"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              options={monthOptions}
            />
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleCSV}>
              <Download className="h-4 w-4" />
              Download CSV
            </Button>
            <Button onClick={handlePDF}>
              <FileText className="h-4 w-4" />
              Export PDF
            </Button>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader
          title={
            <span className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-brand-500" />
              {period === 'all' ? 'All-Time Summary' : `${monthKeyToLabel(period)} Summary`}
            </span>
          }
          subtitle={`${scoped.length} transaction${scoped.length === 1 ? '' : 's'}`}
        />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-lg border border-slate-100 p-4 dark:border-slate-800"
            >
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {s.label}
              </p>
              <p className={`mt-1 text-lg font-bold ${s.tone}`}>{s.value}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
