import { Plus, Download } from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { TransactionFiltersBar } from '@/components/transactions/TransactionFiltersBar';
import { TransactionList } from '@/components/transactions/TransactionList';
import { useApp } from '@/context/AppContext';
import { useUI } from '@/context/UIContext';
import { useToast } from '@/context/ToastContext';
import { useFilteredTransactions } from '@/hooks/useFilteredTransactions';
import { exportTransactionsCSV } from '@/utils/csv';
import { formatCurrency } from '@/utils/format';

/** Full transactions page: search, filter, sort, and CRUD. */
export function TransactionsPage() {
  const { transactions } = useApp();
  const { openAddTransaction, openEditTransaction, confirmDeleteTransaction } = useUI();
  const { notify } = useToast();
  const { filters, setFilters, resetFilters, filtered, activeFilterCount } =
    useFilteredTransactions(transactions);

  // Net total of the currently filtered set (income − expense).
  const filteredTotal = filtered.reduce(
    (acc, t) => acc + (t.type === 'income' ? t.amount : -t.amount),
    0,
  );

  const handleExport = () => {
    if (filtered.length === 0) {
      notify('Nothing to export with the current filters.', 'warning');
      return;
    }
    exportTransactionsCSV(filtered, 'transactions-filtered.csv');
    notify('CSV downloaded', 'success');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader
          title="All Transactions"
          subtitle={`${transactions.length} total`}
          action={
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={handleExport}>
                <Download className="h-4 w-4" />
                <span className="hidden sm:inline">Export</span>
              </Button>
              <Button size="sm" onClick={openAddTransaction}>
                <Plus className="h-4 w-4" />
                Add
              </Button>
            </div>
          }
        />
        <TransactionFiltersBar
          filters={filters}
          onChange={setFilters}
          onReset={resetFilters}
          activeFilterCount={activeFilterCount}
        />
      </Card>

      <Card>
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-slate-500 dark:text-slate-400">
            Showing {filtered.length} of {transactions.length}
          </span>
          <span className="font-medium text-slate-700 dark:text-slate-300">
            Net: {formatCurrency(filteredTotal)}
          </span>
        </div>
        <TransactionList
          transactions={filtered}
          onEdit={openEditTransaction}
          onDelete={confirmDeleteTransaction}
        />
      </Card>
    </div>
  );
}
