import { AlertTriangle, CheckCircle2, XCircle, Wallet } from 'lucide-react';
import type { BudgetUtilization } from '@/types';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { formatCurrency, formatPercent } from '@/utils/format';
import { cn } from '@/utils/cn';

interface Props {
  utilization: BudgetUtilization;
  onManage: () => void;
}

/** Compact budget progress widget for the dashboard. */
export function BudgetWidget({ utilization, onManage }: Props) {
  const { limit, spent, remaining, percentUsed, status } = utilization;

  if (status === 'none') {
    return (
      <Card>
        <CardHeader title="Monthly Budget" subtitle="Stay on top of your spending" />
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/30">
            <Wallet className="h-6 w-6 text-brand-600 dark:text-brand-400" />
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No budget set yet. Set a monthly limit to track utilisation.
          </p>
          <Button size="sm" onClick={onManage}>
            Set Budget
          </Button>
        </div>
      </Card>
    );
  }

  const barColor =
    status === 'exceeded'
      ? 'bg-red-500'
      : status === 'warning'
        ? 'bg-amber-500'
        : 'bg-green-500';

  const statusConfig = {
    safe: {
      icon: CheckCircle2,
      text: 'On track',
      classes: 'text-green-600 dark:text-green-400',
    },
    warning: {
      icon: AlertTriangle,
      text: `Careful — you've used over 80% of your budget`,
      classes: 'text-amber-600 dark:text-amber-400',
    },
    exceeded: {
      icon: XCircle,
      text: 'Budget exceeded!',
      classes: 'text-red-600 dark:text-red-400',
    },
  }[status];

  const StatusIcon = statusConfig.icon;

  return (
    <Card>
      <CardHeader
        title="Monthly Budget"
        subtitle={`${formatCurrency(spent)} of ${formatCurrency(limit)}`}
        action={
          <Button size="sm" variant="ghost" onClick={onManage}>
            Manage
          </Button>
        }
      />

      {/* Progress bar */}
      <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div
          className={cn('h-full rounded-full transition-all duration-500', barColor)}
          style={{ width: `${Math.min(percentUsed, 100)}%` }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between text-sm">
        <span className={cn('flex items-center gap-1.5 font-medium', statusConfig.classes)}>
          <StatusIcon className="h-4 w-4" />
          {formatPercent(percentUsed)} used
        </span>
        <span className="text-slate-500 dark:text-slate-400">
          {remaining >= 0
            ? `${formatCurrency(remaining)} left`
            : `${formatCurrency(Math.abs(remaining))} over`}
        </span>
      </div>

      {status !== 'safe' && (
        <div
          className={cn(
            'mt-3 flex items-start gap-2 rounded-lg p-3 text-xs',
            status === 'exceeded'
              ? 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-300'
              : 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300',
          )}
        >
          <StatusIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{statusConfig.text}</span>
        </div>
      )}
    </Card>
  );
}
