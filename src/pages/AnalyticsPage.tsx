import { Card, CardHeader } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { MonthlyExpenseChart } from '@/charts/MonthlyExpenseChart';
import { IncomeExpenseChart } from '@/charts/IncomeExpenseChart';
import { CategoryPieChart } from '@/charts/CategoryPieChart';
import { TrendChart } from '@/charts/TrendChart';
import { TopCategories } from '@/components/dashboard/TopCategories';
import { useApp } from '@/context/AppContext';
import { useFinancials } from '@/hooks/useFinancials';

/** Analytics page bringing together all charts. */
export function AnalyticsPage() {
  const { transactions } = useApp();
  const { monthly, expenseByCategory, topCategories } = useFinancials();

  if (transactions.length === 0) {
    return (
      <Card>
        <EmptyState
          title="No data to analyse yet"
          description="Add some transactions and your charts and trends will appear here."
        />
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader title="Income vs Expense" subtitle="Monthly comparison" />
          <IncomeExpenseChart data={monthly} />
        </Card>
        <Card>
          <CardHeader title="Monthly Expenses" subtitle="Spending per month" />
          <MonthlyExpenseChart data={monthly} />
        </Card>
      </div>

      <Card>
        <CardHeader title="Spending Trends" subtitle="Income and expense over time" />
        <TrendChart data={monthly} />
      </Card>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader title="Category-wise Expenses" subtitle="Share of total spending" />
          {expenseByCategory.length === 0 ? (
            <EmptyState title="No expenses yet" description="Add expenses to see the breakdown." />
          ) : (
            <CategoryPieChart data={expenseByCategory} />
          )}
        </Card>
        <TopCategories data={topCategories} />
      </div>
    </div>
  );
}
