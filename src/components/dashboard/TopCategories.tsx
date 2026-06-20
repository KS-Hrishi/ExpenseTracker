import type { CategoryAggregate } from '@/types';
import { Card, CardHeader } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { getCategoryColor, getCategoryIcon } from '@/utils/constants';
import { formatCurrency, formatPercent } from '@/utils/format';

/** "Top spending categories" widget with mini progress bars. */
export function TopCategories({ data }: { data: CategoryAggregate[] }) {
  return (
    <Card>
      <CardHeader title="Top Spending Categories" subtitle="Where your money goes" />
      {data.length === 0 ? (
        <EmptyState title="No spending yet" description="Expense categories will appear here." />
      ) : (
        <ul className="space-y-4">
          {data.map((item) => (
            <li key={item.category}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <span aria-hidden>{getCategoryIcon(item.category)}</span>
                  {item.category}
                </span>
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  {formatCurrency(item.total)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${item.percent}%`,
                      backgroundColor: getCategoryColor(item.category),
                    }}
                  />
                </div>
                <span className="w-12 text-right text-xs text-slate-500 dark:text-slate-400">
                  {formatPercent(item.percent)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
