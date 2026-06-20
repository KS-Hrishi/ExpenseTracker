import { Plus } from 'lucide-react';
import type { Transaction } from '@/types';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { TransactionList } from '@/components/transactions/TransactionList';
import { useUI } from '@/context/UIContext';

interface Props {
  transactions: Transaction[];
  onViewAll: () => void;
}

/** Dashboard widget showing the five most recent transactions. */
export function RecentTransactions({ transactions, onViewAll }: Props) {
  const { openEditTransaction, confirmDeleteTransaction, openAddTransaction } = useUI();
  const recent = transactions.slice(0, 5);

  return (
    <Card>
      <CardHeader
        title="Recent Transactions"
        subtitle="Your latest activity"
        action={
          transactions.length > 0 && (
            <Button size="sm" variant="ghost" onClick={onViewAll}>
              View all
            </Button>
          )
        }
      />
      <TransactionList
        transactions={recent}
        onEdit={openEditTransaction}
        onDelete={confirmDeleteTransaction}
        emptyTitle="No transactions yet"
        emptyDescription="Add your first income or expense to get started."
      />
      {transactions.length === 0 && (
        <div className="mt-2 flex justify-center">
          <Button size="sm" onClick={openAddTransaction}>
            <Plus className="h-4 w-4" />
            Add Transaction
          </Button>
        </div>
      )}
    </Card>
  );
}
