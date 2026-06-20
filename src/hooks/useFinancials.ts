import { useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import {
  computeBudgetUtilization,
  computeCategoryAggregates,
  computeMonthlyAggregates,
  computeMonthlyComparison,
  computeSummary,
  currentMonthKey,
  transactionsInMonth,
} from '@/utils/calculations';

/**
 * Derives all the financial figures the dashboard and analytics views need
 * from the raw transactions in the app store. Memoised so the (potentially
 * heavy) aggregations only re-run when the underlying data changes.
 */
export function useFinancials() {
  const { transactions, budget } = useApp();

  return useMemo(() => {
    const summary = computeSummary(transactions);
    const monthly = computeMonthlyAggregates(transactions, 6);
    const expenseByCategory = computeCategoryAggregates(transactions, 'expense');
    const incomeByCategory = computeCategoryAggregates(transactions, 'income');
    const comparison = computeMonthlyComparison(transactions);

    const monthKey = currentMonthKey();
    const monthExpenses = transactionsInMonth(transactions, monthKey)
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0);
    const budgetUtilization = computeBudgetUtilization(monthExpenses, budget);

    return {
      summary,
      monthly,
      expenseByCategory,
      incomeByCategory,
      comparison,
      budgetUtilization,
      monthExpenses,
      topCategories: expenseByCategory.slice(0, 5),
    };
  }, [transactions, budget]);
}
