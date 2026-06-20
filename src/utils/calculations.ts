import { format, parseISO } from 'date-fns';
import type {
  Budget,
  BudgetStatus,
  BudgetUtilization,
  CategoryAggregate,
  FinancialSummary,
  MonthlyAggregate,
  Transaction,
} from '@/types';
import { BUDGET_WARNING_THRESHOLD } from './constants';
import { monthKeyToLabel } from './format';

/** Sum the amounts of all transactions of a given type. */
function sumByType(transactions: Transaction[], type: Transaction['type']): number {
  return transactions
    .filter((t) => t.type === type)
    .reduce((acc, t) => acc + t.amount, 0);
}

/** Compute the top-level dashboard figures. */
export function computeSummary(transactions: Transaction[]): FinancialSummary {
  const totalIncome = sumByType(transactions, 'income');
  const totalExpenses = sumByType(transactions, 'expense');
  const balance = totalIncome - totalExpenses;
  // Savings rate = (income - expenses) / income. Guard against divide-by-zero.
  const savingsRate =
    totalIncome > 0 ? Math.max(0, (balance / totalIncome) * 100) : 0;

  return { totalIncome, totalExpenses, balance, savingsRate };
}

/** Returns the month key ("YYYY-MM") for an ISO date. */
export function monthKeyOf(isoDate: string): string {
  try {
    return format(parseISO(isoDate), 'yyyy-MM');
  } catch {
    return isoDate.slice(0, 7);
  }
}

/** The month key for the current month. */
export function currentMonthKey(): string {
  return format(new Date(), 'yyyy-MM');
}

/** Filter transactions to a specific month key. */
export function transactionsInMonth(
  transactions: Transaction[],
  monthKey: string,
): Transaction[] {
  return transactions.filter((t) => monthKeyOf(t.date) === monthKey);
}

/**
 * Build a chronological list of monthly aggregates.
 * If `lastNMonths` is provided, the result is padded so the most recent N
 * months always appear (even months with no activity), which keeps charts
 * visually stable.
 */
export function computeMonthlyAggregates(
  transactions: Transaction[],
  lastNMonths?: number,
): MonthlyAggregate[] {
  const map = new Map<string, MonthlyAggregate>();

  const ensure = (monthKey: string): MonthlyAggregate => {
    let entry = map.get(monthKey);
    if (!entry) {
      entry = {
        monthKey,
        label: monthKeyToLabel(monthKey),
        income: 0,
        expense: 0,
        balance: 0,
      };
      map.set(monthKey, entry);
    }
    return entry;
  };

  for (const t of transactions) {
    const entry = ensure(monthKeyOf(t.date));
    if (t.type === 'income') entry.income += t.amount;
    else entry.expense += t.amount;
  }

  // Optionally pad the most recent N months.
  if (lastNMonths && lastNMonths > 0) {
    const now = new Date();
    for (let i = 0; i < lastNMonths; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      ensure(format(d, 'yyyy-MM'));
    }
  }

  const list = Array.from(map.values()).map((m) => ({
    ...m,
    balance: m.income - m.expense,
  }));

  list.sort((a, b) => a.monthKey.localeCompare(b.monthKey));

  if (lastNMonths && lastNMonths > 0) {
    return list.slice(-lastNMonths);
  }
  return list;
}

/**
 * Aggregate expense transactions by category, sorted high → low.
 * `type` lets you reuse this for income breakdowns too.
 */
export function computeCategoryAggregates(
  transactions: Transaction[],
  type: Transaction['type'] = 'expense',
): CategoryAggregate[] {
  const filtered = transactions.filter((t) => t.type === type);
  const total = filtered.reduce((acc, t) => acc + t.amount, 0);

  const map = new Map<string, number>();
  for (const t of filtered) {
    map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
  }

  const list: CategoryAggregate[] = Array.from(map.entries()).map(
    ([category, value]) => ({
      category: category as CategoryAggregate['category'],
      total: value,
      percent: total > 0 ? (value / total) * 100 : 0,
    }),
  );

  list.sort((a, b) => b.total - a.total);
  return list;
}

/** Compute budget utilisation for a given set of (already-month-filtered) txns. */
export function computeBudgetUtilization(
  monthExpenses: number,
  budget: Budget,
): BudgetUtilization {
  const limit = budget.monthlyLimit || 0;
  const spent = monthExpenses;
  const remaining = limit - spent;
  const percentUsed = limit > 0 ? (spent / limit) * 100 : 0;

  let status: BudgetStatus = 'none';
  if (limit > 0) {
    if (percentUsed >= 100) status = 'exceeded';
    else if (percentUsed >= BUDGET_WARNING_THRESHOLD * 100) status = 'warning';
    else status = 'safe';
  }

  return { limit, spent, remaining, percentUsed, status };
}

/**
 * Month-over-month spending comparison.
 * Returns the current month expense, previous month expense and the
 * percentage change (positive = spending increased).
 */
export function computeMonthlyComparison(transactions: Transaction[]): {
  current: number;
  previous: number;
  changePercent: number;
} {
  const now = new Date();
  const currentKey = format(now, 'yyyy-MM');
  const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevKey = format(prevDate, 'yyyy-MM');

  const current = transactionsInMonth(transactions, currentKey)
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);
  const previous = transactionsInMonth(transactions, prevKey)
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const changePercent =
    previous > 0 ? ((current - previous) / previous) * 100 : current > 0 ? 100 : 0;

  return { current, previous, changePercent };
}
