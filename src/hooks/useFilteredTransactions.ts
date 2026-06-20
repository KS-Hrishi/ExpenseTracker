import { useMemo, useState } from 'react';
import type { Transaction, TransactionFilters } from '@/types';

export const DEFAULT_FILTERS: TransactionFilters = {
  search: '',
  type: 'all',
  category: 'all',
  startDate: '',
  endDate: '',
  sortField: 'date',
  sortDirection: 'desc',
};

/**
 * Encapsulates the search / filter / sort logic for a transaction list.
 * Returns the filtered list plus the current filter state and a setter, so
 * the UI stays declarative.
 */
export function useFilteredTransactions(transactions: Transaction[]) {
  const [filters, setFilters] = useState<TransactionFilters>(DEFAULT_FILTERS);

  const filtered = useMemo(() => {
    const search = filters.search.trim().toLowerCase();

    const result = transactions.filter((t) => {
      // Text search across description and category.
      if (
        search &&
        !t.description.toLowerCase().includes(search) &&
        !t.category.toLowerCase().includes(search)
      ) {
        return false;
      }
      // Type filter.
      if (filters.type !== 'all' && t.type !== filters.type) return false;
      // Category filter.
      if (filters.category !== 'all' && t.category !== filters.category) {
        return false;
      }
      // Date range filter (inclusive).
      if (filters.startDate && t.date < filters.startDate) return false;
      if (filters.endDate && t.date > filters.endDate) return false;
      return true;
    });

    // Sorting.
    const dir = filters.sortDirection === 'asc' ? 1 : -1;
    result.sort((a, b) => {
      if (filters.sortField === 'amount') {
        return (a.amount - b.amount) * dir;
      }
      // date
      const cmp = a.date.localeCompare(b.date);
      return cmp * dir;
    });

    return result;
  }, [transactions, filters]);

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  const activeFilterCount =
    (filters.search ? 1 : 0) +
    (filters.type !== 'all' ? 1 : 0) +
    (filters.category !== 'all' ? 1 : 0) +
    (filters.startDate ? 1 : 0) +
    (filters.endDate ? 1 : 0);

  return { filters, setFilters, resetFilters, filtered, activeFilterCount };
}
