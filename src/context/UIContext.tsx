import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Transaction } from '@/types';
import { TransactionForm } from '@/components/transactions/TransactionForm';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { useApp } from './AppContext';
import { useToast } from './ToastContext';
import { formatCurrency } from '@/utils/format';

/**
 * Owns the app-wide transaction modal and delete-confirmation dialog so that
 * any component (the header's Quick Add, a list row, a calendar day) can open
 * them without each page re-implementing the wiring.
 */
interface UIContextValue {
  openAddTransaction: () => void;
  openEditTransaction: (t: Transaction) => void;
  confirmDeleteTransaction: (t: Transaction) => void;
}

const UIContext = createContext<UIContextValue | undefined>(undefined);

export function UIProvider({ children }: { children: ReactNode }) {
  const { deleteTransaction } = useApp();
  const { notify } = useToast();

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [pendingDelete, setPendingDelete] = useState<Transaction | null>(null);

  const openAddTransaction = useCallback(() => {
    setEditing(null);
    setFormOpen(true);
  }, []);

  const openEditTransaction = useCallback((t: Transaction) => {
    setEditing(t);
    setFormOpen(true);
  }, []);

  const confirmDeleteTransaction = useCallback((t: Transaction) => {
    setPendingDelete(t);
  }, []);

  const handleDelete = useCallback(async () => {
    if (!pendingDelete) return;
    await deleteTransaction(pendingDelete.id);
    notify('Transaction deleted', 'success');
    setPendingDelete(null);
  }, [pendingDelete, deleteTransaction, notify]);

  const value = useMemo(
    () => ({ openAddTransaction, openEditTransaction, confirmDeleteTransaction }),
    [openAddTransaction, openEditTransaction, confirmDeleteTransaction],
  );

  return (
    <UIContext.Provider value={value}>
      {children}

      <TransactionForm
        open={formOpen}
        editing={editing}
        onClose={() => setFormOpen(false)}
      />

      <ConfirmDialog
        open={pendingDelete !== null}
        title="Delete transaction?"
        message={
          pendingDelete
            ? `This will permanently remove "${pendingDelete.description}" (${formatCurrency(
                pendingDelete.amount,
              )}). This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        destructive
        onConfirm={handleDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </UIContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useUI(): UIContextValue {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used within a UIProvider');
  return ctx;
}
