import { useMemo, useState } from 'react';
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  subMonths,
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Transaction } from '@/types';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { TransactionList } from '@/components/transactions/TransactionList';
import { useApp } from '@/context/AppContext';
import { useUI } from '@/context/UIContext';
import { formatCompactCurrency, formatDate } from '@/utils/format';
import { cn } from '@/utils/cn';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * Calendar view: a month grid where each day shows its net expense total.
 * Clicking a day reveals that day's transactions below.
 */
export function ExpenseCalendar() {
  const { transactions } = useApp();
  const { openEditTransaction, confirmDeleteTransaction } = useUI();

  // `cursor` is the first day of the month currently shown in the grid.
  const [cursor, setCursor] = useState<Date>(() => new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  // Index expense totals per ISO day for the visible month.
  const totalsByDay = useMemo(() => {
    const map = new Map<string, number>();
    for (const t of transactions) {
      if (t.type !== 'expense') continue;
      map.set(t.date, (map.get(t.date) ?? 0) + t.amount);
    }
    return map;
  }, [transactions]);

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(cursor));
    const end = endOfWeek(endOfMonth(cursor));
    return eachDayOfInterval({ start, end });
  }, [cursor]);

  const selectedTransactions: Transaction[] = useMemo(() => {
    if (!selectedDate) return [];
    return transactions.filter((t) => t.date === selectedDate);
  }, [transactions, selectedDate]);

  const today = new Date();

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader
          title={format(cursor, 'MMMM yyyy')}
          subtitle="Daily expense overview"
          action={
            <div className="flex items-center gap-1">
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setCursor((c) => subMonths(c, 1))}
                aria-label="Previous month"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setCursor(new Date())}>
                Today
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setCursor((c) => addMonths(c, 1))}
                aria-label="Next month"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          }
        />

        {/* Weekday header */}
        <div className="mb-1 grid grid-cols-7 gap-1">
          {WEEKDAYS.map((d) => (
            <div
              key={d}
              className="py-1 text-center text-xs font-medium text-slate-400"
            >
              {d}
            </div>
          ))}
        </div>

        {/* Day grid */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((day) => {
            const iso = format(day, 'yyyy-MM-dd');
            const total = totalsByDay.get(iso) ?? 0;
            const inMonth = isSameMonth(day, cursor);
            const isToday = isSameDay(day, today);
            const isSelected = selectedDate === iso;

            return (
              <button
                key={iso}
                onClick={() => setSelectedDate(isSelected ? null : iso)}
                className={cn(
                  'flex aspect-square flex-col items-center justify-start rounded-lg border p-1 text-center transition-colors',
                  inMonth
                    ? 'border-slate-100 dark:border-slate-800'
                    : 'border-transparent opacity-40',
                  isSelected
                    ? 'ring-2 ring-brand-500'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/60',
                )}
              >
                <span
                  className={cn(
                    'mt-0.5 flex h-6 w-6 items-center justify-center rounded-full text-xs',
                    isToday
                      ? 'bg-brand-600 font-semibold text-white'
                      : 'text-slate-600 dark:text-slate-300',
                  )}
                >
                  {format(day, 'd')}
                </span>
                {total > 0 && (
                  <span className="mt-auto w-full truncate text-[10px] font-medium text-red-500">
                    {formatCompactCurrency(total)}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </Card>

      {selectedDate && (
        <Card>
          <CardHeader
            title={formatDate(selectedDate)}
            subtitle={`${selectedTransactions.length} transaction${
              selectedTransactions.length === 1 ? '' : 's'
            }`}
            action={
              <Button size="sm" variant="ghost" onClick={() => setSelectedDate(null)}>
                Close
              </Button>
            }
          />
          <TransactionList
            transactions={selectedTransactions}
            onEdit={openEditTransaction}
            onDelete={confirmDeleteTransaction}
            emptyTitle="No transactions on this day"
            emptyDescription="Pick another day or add a new transaction."
          />
        </Card>
      )}
    </div>
  );
}
