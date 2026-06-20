import { Plus } from 'lucide-react';
import { useUI } from '@/context/UIContext';

/** Floating action button for quickly adding a transaction (mobile-friendly). */
export function QuickAddButton() {
  const { openAddTransaction } = useUI();
  return (
    <button
      onClick={openAddTransaction}
      className="fixed bottom-6 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg transition-transform hover:scale-105 hover:bg-brand-700 active:scale-95 lg:hidden"
      aria-label="Quick add transaction"
    >
      <Plus className="h-6 w-6" />
    </button>
  );
}
