import { useEffect, useMemo, useState, type FormEvent } from 'react';
import type { Transaction, TransactionInput, TransactionType } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { getCategoriesForType } from '@/utils/constants';
import { todayISO } from '@/utils/format';
import { validateTransaction, isValid, type ValidationErrors } from '@/utils/validation';
import { cn } from '@/utils/cn';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/context/ToastContext';

interface TransactionFormProps {
  open: boolean;
  onClose: () => void;
  /** When provided, the form edits this transaction instead of creating one. */
  editing?: Transaction | null;
}

const emptyForm = (): TransactionInput => ({
  type: 'expense',
  amount: 0,
  category: 'Food',
  description: '',
  date: todayISO(),
});

/** Create / edit transaction modal with full validation. */
export function TransactionForm({ open, onClose, editing }: TransactionFormProps) {
  const { addTransaction, updateTransaction } = useApp();
  const { notify } = useToast();

  const [form, setForm] = useState<TransactionInput>(emptyForm);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  // Keep the amount field as a string so the user can clear/edit it freely.
  const [amountText, setAmountText] = useState('');

  // Sync form when opening or switching between create/edit.
  useEffect(() => {
    if (!open) return;
    if (editing) {
      setForm({
        type: editing.type,
        amount: editing.amount,
        category: editing.category,
        description: editing.description,
        date: editing.date,
      });
      setAmountText(String(editing.amount));
    } else {
      setForm(emptyForm());
      setAmountText('');
    }
    setErrors({});
  }, [open, editing]);

  const categoryOptions = useMemo(
    () => getCategoriesForType(form.type).map((c) => ({ label: c, value: c })),
    [form.type],
  );

  const setType = (type: TransactionType) => {
    // When switching type, snap the category to a valid one for that type.
    const [first] = getCategoriesForType(type);
    setForm((prev) => ({ ...prev, type, category: first }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amountText);
    const candidate: TransactionInput = {
      ...form,
      amount: Number.isNaN(parsedAmount) ? 0 : parsedAmount,
      description: form.description.trim(),
    };

    const validationErrors = validateTransaction(candidate);
    setErrors(validationErrors);
    if (!isValid(validationErrors)) return;

    setSubmitting(true);
    try {
      if (editing) {
        await updateTransaction(editing.id, candidate);
        notify('Transaction updated', 'success');
      } else {
        await addTransaction(candidate);
        notify('Transaction added', 'success');
      }
      onClose();
    } catch {
      notify('Something went wrong. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editing ? 'Edit Transaction' : 'Add Transaction'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Type toggle */}
        <div className="grid grid-cols-2 gap-2 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
          {(['expense', 'income'] as TransactionType[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={cn(
                'rounded-md py-2 text-sm font-medium capitalize transition-colors',
                form.type === t
                  ? t === 'income'
                    ? 'bg-green-500 text-white shadow-sm'
                    : 'bg-red-500 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100',
              )}
            >
              {t}
            </button>
          ))}
        </div>

        <Input
          label="Amount"
          name="amount"
          type="number"
          inputMode="decimal"
          step="0.01"
          min="0"
          placeholder="0.00"
          value={amountText}
          onChange={(e) => setAmountText(e.target.value)}
          error={errors.amount}
        />

        <Select
          label="Category"
          name="category"
          options={categoryOptions}
          value={form.category}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, category: e.target.value as TransactionInput['category'] }))
          }
          error={errors.category}
        />

        <Input
          label="Description"
          name="description"
          placeholder="e.g. Lunch with client"
          value={form.description}
          onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
          error={errors.description}
          maxLength={120}
        />

        <Input
          label="Date"
          name="date"
          type="date"
          value={form.date}
          onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
          error={errors.date}
        />

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={submitting}>
            {editing ? 'Save Changes' : 'Add Transaction'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
