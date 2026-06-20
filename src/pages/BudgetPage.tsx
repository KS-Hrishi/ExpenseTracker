import { BudgetManager } from '@/components/budget/BudgetManager';
import { TopCategories } from '@/components/dashboard/TopCategories';
import { useFinancials } from '@/hooks/useFinancials';

/** Budget page: set the monthly limit and review utilisation + top categories. */
export function BudgetPage() {
  const { topCategories } = useFinancials();
  return (
    <div className="space-y-6">
      <BudgetManager />
      <TopCategories data={topCategories} />
    </div>
  );
}
