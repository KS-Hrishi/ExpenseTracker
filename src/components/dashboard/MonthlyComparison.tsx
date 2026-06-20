import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { formatCurrency, formatPercent } from '@/utils/format';
import { cn } from '@/utils/cn';

interface Props {
  current: number;
  previous: number;
  changePercent: number;
}

/** Compares this month's spending to last month's. */
export function MonthlyComparison({ current, previous, changePercent }: Props) {
  const up = changePercent > 0;
  const flat = changePercent === 0;

  // For expenses, spending less than last month is "good".
  const tone = flat
    ? 'text-slate-500'
    : up
      ? 'text-red-600 dark:text-red-400'
      : 'text-green-600 dark:text-green-400';

  const Icon = flat ? Minus : up ? ArrowUpRight : ArrowDownRight;

  return (
    <Card>
      <CardHeader
        title="Monthly Comparison"
        subtitle="This month vs last month spending"
      />
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">This month</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            {formatCurrency(current)}
          </p>
        </div>
        <div className={cn('flex items-center gap-1 text-sm font-semibold', tone)}>
          <Icon className="h-4 w-4" />
          {flat ? 'No change' : formatPercent(Math.abs(changePercent))}
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
        Last month: {formatCurrency(previous)}
        {!flat && (
          <>
            {' · '}
            {up ? 'Spending increased' : 'Spending decreased'}
          </>
        )}
      </p>
    </Card>
  );
}
