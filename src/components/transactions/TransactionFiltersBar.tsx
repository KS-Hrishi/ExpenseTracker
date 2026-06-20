import { Search, SlidersHorizontal, X, ArrowUpDown } from 'lucide-react';
import type { TransactionFilters, SortField } from '@/types';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/utils/constants';

interface Props {
  filters: TransactionFilters;
  onChange: (filters: TransactionFilters) => void;
  onReset: () => void;
  activeFilterCount: number;
}

const allCategories = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES].filter(
  (c, i, arr) => arr.indexOf(c) === i,
);

/** Search + filter + sort controls for the transactions list. */
export function TransactionFiltersBar({
  filters,
  onChange,
  onReset,
  activeFilterCount,
}: Props) {
  const update = (patch: Partial<TransactionFilters>) =>
    onChange({ ...filters, ...patch });

  const toggleSortField = (field: SortField) => {
    if (filters.sortField === field) {
      update({ sortDirection: filters.sortDirection === 'asc' ? 'desc' : 'asc' });
    } else {
      update({ sortField: field, sortDirection: 'desc' });
    }
  };

  return (
    <div className="space-y-3">
      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          name="search"
          placeholder="Search by description or category…"
          value={filters.search}
          onChange={(e) => update({ search: e.target.value })}
          className="pl-9"
        />
      </div>

      {/* Filters grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Select
          name="type"
          value={filters.type}
          onChange={(e) => update({ type: e.target.value as TransactionFilters['type'] })}
          options={[
            { label: 'All types', value: 'all' },
            { label: 'Income', value: 'income' },
            { label: 'Expense', value: 'expense' },
          ]}
        />
        <Select
          name="category"
          value={filters.category}
          onChange={(e) =>
            update({ category: e.target.value as TransactionFilters['category'] })
          }
          options={[
            { label: 'All categories', value: 'all' },
            ...allCategories.map((c) => ({ label: c, value: c })),
          ]}
        />
        <Input
          name="startDate"
          type="date"
          value={filters.startDate}
          onChange={(e) => update({ startDate: e.target.value })}
          aria-label="From date"
        />
        <Input
          name="endDate"
          type="date"
          value={filters.endDate}
          onChange={(e) => update({ endDate: e.target.value })}
          aria-label="To date"
        />
      </div>

      {/* Sort + reset */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
          <ArrowUpDown className="h-3.5 w-3.5" /> Sort:
        </span>
        <Button
          size="sm"
          variant={filters.sortField === 'date' ? 'secondary' : 'ghost'}
          onClick={() => toggleSortField('date')}
        >
          Date {filters.sortField === 'date' && (filters.sortDirection === 'asc' ? '↑' : '↓')}
        </Button>
        <Button
          size="sm"
          variant={filters.sortField === 'amount' ? 'secondary' : 'ghost'}
          onClick={() => toggleSortField('amount')}
        >
          Amount {filters.sortField === 'amount' && (filters.sortDirection === 'asc' ? '↑' : '↓')}
        </Button>

        {activeFilterCount > 0 && (
          <Button size="sm" variant="ghost" onClick={onReset} className="ml-auto text-slate-500">
            <X className="h-3.5 w-3.5" />
            Clear filters ({activeFilterCount})
          </Button>
        )}
        {activeFilterCount === 0 && (
          <span className="ml-auto flex items-center gap-1.5 text-xs text-slate-400">
            <SlidersHorizontal className="h-3.5 w-3.5" /> No filters applied
          </span>
        )}
      </div>
    </div>
  );
}
