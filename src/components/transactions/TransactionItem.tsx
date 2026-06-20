import { Pencil, Trash2, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import type { Transaction } from '@/types';
import { getCategoryColor, getCategoryIcon } from '@/utils/constants';
import { formatCurrency, formatDate } from '@/utils/format';
import { cn } from '@/utils/cn';

interface TransactionItemProps {
  transaction: Transaction;
  onEdit: (t: Transaction) => void;
  onDelete: (t: Transaction) => void;
}

/** A single row in the transactions list. */
export function TransactionItem({ transaction, onEdit, onDelete }: TransactionItemProps) {
  const isIncome = transaction.type === 'income';

  return (
    <div className="group flex items-center gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60">
      {/* Category icon */}
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg"
        style={{ backgroundColor: `${getCategoryColor(transaction.category)}1a` }}
      >
        <span aria-hidden>{getCategoryIcon(transaction.category)}</span>
      </div>

      {/* Details */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
          {transaction.description}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {transaction.category} · {formatDate(transaction.date)}
        </p>
      </div>

      {/* Amount */}
      <div
        className={cn(
          'flex items-center gap-1 text-sm font-semibold',
          isIncome ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400',
        )}
      >
        {isIncome ? (
          <ArrowUpRight className="h-4 w-4" />
        ) : (
          <ArrowDownLeft className="h-4 w-4" />
        )}
        {isIncome ? '+' : '-'}
        {formatCurrency(transaction.amount)}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
        <button
          onClick={() => onEdit(transaction)}
          className="rounded-md p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-slate-200"
          aria-label="Edit transaction"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          onClick={() => onDelete(transaction)}
          className="rounded-md p-1.5 text-slate-400 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/40 dark:hover:text-red-400"
          aria-label="Delete transaction"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
