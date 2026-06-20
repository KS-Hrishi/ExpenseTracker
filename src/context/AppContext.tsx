import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';
import type { Budget, Transaction, TransactionInput } from '@/types';
import { transactionService } from '@/services/transactionService';
import { budgetService } from '@/services/budgetService';

/**
 * The single application data store, built on Context API + useReducer.
 *
 * It owns the canonical list of transactions and the budget, mediates all
 * mutations through the service layer, and exposes a small, intention-revealing
 * API to the rest of the app (addTransaction, updateTransaction, ...).
 */

interface AppState {
  transactions: Transaction[];
  budget: Budget;
  loading: boolean;
}

type Action =
  | { type: 'INIT'; transactions: Transaction[]; budget: Budget }
  | { type: 'SET_TRANSACTIONS'; transactions: Transaction[] }
  | { type: 'SET_BUDGET'; budget: Budget }
  | { type: 'SET_LOADING'; loading: boolean };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'INIT':
      return {
        transactions: action.transactions,
        budget: action.budget,
        loading: false,
      };
    case 'SET_TRANSACTIONS':
      return { ...state, transactions: action.transactions };
    case 'SET_BUDGET':
      return { ...state, budget: action.budget };
    case 'SET_LOADING':
      return { ...state, loading: action.loading };
    default:
      return state;
  }
}

interface AppContextValue extends AppState {
  addTransaction: (input: TransactionInput) => Promise<void>;
  updateTransaction: (id: string, input: TransactionInput) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  setBudget: (budget: Budget) => Promise<void>;
  clearAll: () => Promise<void>;
  importTransactions: (transactions: Transaction[]) => Promise<void>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const initialState: AppState = {
  transactions: [],
  budget: { monthlyLimit: 0 },
  loading: true,
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Hydrate from storage on first mount.
  useEffect(() => {
    let active = true;
    (async () => {
      const [transactions, budget] = await Promise.all([
        transactionService.getAll(),
        budgetService.get(),
      ]);
      if (active) dispatch({ type: 'INIT', transactions, budget });
    })();
    return () => {
      active = false;
    };
  }, []);

  const addTransaction = useCallback(async (input: TransactionInput) => {
    const updated = await transactionService.create(input);
    dispatch({ type: 'SET_TRANSACTIONS', transactions: updated });
  }, []);

  const updateTransaction = useCallback(
    async (id: string, input: TransactionInput) => {
      const updated = await transactionService.update(id, input);
      dispatch({ type: 'SET_TRANSACTIONS', transactions: updated });
    },
    [],
  );

  const deleteTransaction = useCallback(async (id: string) => {
    const updated = await transactionService.remove(id);
    dispatch({ type: 'SET_TRANSACTIONS', transactions: updated });
  }, []);

  const setBudget = useCallback(async (budget: Budget) => {
    const saved = await budgetService.set(budget);
    dispatch({ type: 'SET_BUDGET', budget: saved });
  }, []);

  const clearAll = useCallback(async () => {
    const updated = await transactionService.clear();
    dispatch({ type: 'SET_TRANSACTIONS', transactions: updated });
  }, []);

  const importTransactions = useCallback(async (transactions: Transaction[]) => {
    const updated = await transactionService.saveAll(transactions);
    dispatch({ type: 'SET_TRANSACTIONS', transactions: updated });
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      ...state,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      setBudget,
      clearAll,
      importTransactions,
    }),
    [
      state,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      setBudget,
      clearAll,
      importTransactions,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within an AppProvider');
  return ctx;
}
