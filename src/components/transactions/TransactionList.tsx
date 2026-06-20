import { ReceiptText } from 'lucide-react';
import type { Transaction } from '@/types';
import { TransactionItem } from './TransactionItem';
import { EmptyState } from '@/components/ui/EmptyState';

interface Props {
  transactions: Transaction[];
  onEdit: (t: Transaction) => void;
  onDelete: (t: Transaction) => void;
  emptyTitle?: string;
  emptyDescription?: string;
}

/** Renders a list of transactions or an empty state. */
export function TransactionList({
  transactions,
  onEdit,
  onDelete,
  emptyTitle = 'No transactions found',
  emptyDescription = 'Try adjusting your filters, or add your first transaction.',
}: Props) {
  if (transactions.length === 0) {
    return (
      <EmptyState
        icon={ReceiptText}
        title={emptyTitle}
        description={emptyDescription}
      />
    );
  }

  return (
    <div className="divide-y divide-slate-100 dark:divide-slate-800">
      {transactions.map((t) => (
        <TransactionItem
          key={t.id}
          transaction={t}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
