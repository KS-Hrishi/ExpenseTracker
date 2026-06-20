import { Fragment } from 'react';
import { ChevronUp, ChevronDown, LayoutGrid, Check } from 'lucide-react';
import type { Page } from '@/components/layout/navigation';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { SummaryCards } from '@/components/dashboard/SummaryCards';
import { RecentTransactions } from '@/components/dashboard/RecentTransactions';
import { BudgetWidget } from '@/components/dashboard/BudgetWidget';
import { TopCategories } from '@/components/dashboard/TopCategories';
import { MonthlyComparison } from '@/components/dashboard/MonthlyComparison';
import { FinancialInsights } from '@/components/dashboard/FinancialInsights';
import { MonthlyExpenseChart } from '@/charts/MonthlyExpenseChart';
import { CategoryPieChart } from '@/charts/CategoryPieChart';
import { useApp } from '@/context/AppContext';
import { useFinancials } from '@/hooks/useFinancials';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { cn } from '@/utils/cn';

/** Identifiers for the rearrangeable dashboard widgets. */
type WidgetId =
  | 'recent'
  | 'budget'
  | 'insights'
  | 'comparison'
  | 'monthlyChart'
  | 'categoryChart'
  | 'topCategories';

const DEFAULT_ORDER: WidgetId[] = [
  'monthlyChart',
  'budget',
  'categoryChart',
  'topCategories',
  'recent',
  'comparison',
  'insights',
];

const WIDGET_LABELS: Record<WidgetId, string> = {
  recent: 'Recent Transactions',
  budget: 'Budget',
  insights: 'Financial Insights',
  comparison: 'Monthly Comparison',
  monthlyChart: 'Monthly Expenses',
  categoryChart: 'Category Breakdown',
  topCategories: 'Top Categories',
};

interface DashboardPageProps {
  onNavigate: (page: Page) => void;
}

/**
 * The main dashboard. Widgets can be re-ordered in "Customize" mode and the
 * chosen order is persisted to localStorage so it survives reloads.
 */
export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const { transactions } = useApp();
  const financials = useFinancials();
  const [order, setOrder] = useLocalStorage<WidgetId[]>(
    'expense-tracker:dashboard-order',
    DEFAULT_ORDER,
  );
  const [editing, setEditing] = useLocalStorage<boolean>(
    'expense-tracker:dashboard-editing',
    false,
  );

  // Guard against stale persisted orders (e.g. after adding/removing widgets).
  const safeOrder = DEFAULT_ORDER.every((id) => order.includes(id))
    ? order
    : DEFAULT_ORDER;

  const move = (index: number, direction: -1 | 1) => {
    const next = [...safeOrder];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setOrder(next);
  };

  const renderWidget = (id: WidgetId) => {
    switch (id) {
      case 'recent':
        return (
          <RecentTransactions
            transactions={transactions}
            onViewAll={() => onNavigate('transactions')}
          />
        );
      case 'budget':
        return (
          <BudgetWidget
            utilization={financials.budgetUtilization}
            onManage={() => onNavigate('budget')}
          />
        );
      case 'insights':
        return <FinancialInsights />;
      case 'comparison':
        return <MonthlyComparison {...financials.comparison} />;
      case 'monthlyChart':
        return (
          <Card>
            <CardHeader title="Monthly Expenses" subtitle="Last 6 months" />
            <MonthlyExpenseChart data={financials.monthly} />
          </Card>
        );
      case 'categoryChart':
        return (
          <Card>
            <CardHeader title="Expenses by Category" subtitle="Current breakdown" />
            {financials.expenseByCategory.length === 0 ? (
              <EmptyState title="No expenses yet" description="Add expenses to see the breakdown." />
            ) : (
              <CategoryPieChart data={financials.expenseByCategory} />
            )}
          </Card>
        );
      case 'topCategories':
        return <TopCategories data={financials.topCategories} />;
      default:
        return null;
    }
  };

  const isEmpty = transactions.length === 0;

  return (
    <div className="space-y-6">
      {/* Headline figures */}
      <SummaryCards summary={financials.summary} />

      {/* Customize toolbar */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {editing
            ? 'Use the arrows to rearrange your widgets.'
            : 'Your financial overview at a glance.'}
        </p>
        <Button
          size="sm"
          variant={editing ? 'primary' : 'outline'}
          onClick={() => setEditing(!editing)}
        >
          {editing ? <Check className="h-4 w-4" /> : <LayoutGrid className="h-4 w-4" />}
          {editing ? 'Done' : 'Customize'}
        </Button>
      </div>

      {isEmpty && !editing ? (
        <EmptyState
          title="Welcome to Expense Tracker"
          description="You have no transactions yet. Use the Add Transaction button to record your first income or expense and watch your dashboard come to life."
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {safeOrder.map((id, index) => (
            <Fragment key={id}>
              <div
                className={cn(
                  'relative',
                  // The two chart widgets read better full-width on large screens.
                  (id === 'monthlyChart' || id === 'insights') && 'lg:col-span-2',
                  editing && 'rounded-xl ring-2 ring-dashed ring-brand-300 dark:ring-brand-700',
                )}
              >
                {editing && (
                  <div className="absolute right-2 top-2 z-10 flex items-center gap-1 rounded-lg bg-white/90 p-1 shadow-sm dark:bg-slate-800/90">
                    <span className="px-1 text-xs font-medium text-slate-500">
                      {WIDGET_LABELS[id]}
                    </span>
                    <button
                      onClick={() => move(index, -1)}
                      disabled={index === 0}
                      className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-700"
                      aria-label="Move up"
                    >
                      <ChevronUp className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => move(index, 1)}
                      disabled={index === safeOrder.length - 1}
                      className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-700"
                      aria-label="Move down"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </button>
                  </div>
                )}
                {renderWidget(id)}
              </div>
            </Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
