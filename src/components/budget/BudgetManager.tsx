import { useEffect, useState } from 'react';
import { Wallet, AlertTriangle, XCircle, CheckCircle2 } from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/context/ToastContext';
import { useFinancials } from '@/hooks/useFinancials';
import { formatCurrency, formatPercent } from '@/utils/format';
import { cn } from '@/utils/cn';

/** Full budget management surface (used on the Budget page). */
export function BudgetManager() {
  const { budget, setBudget } = useApp();
  const { notify } = useToast();
  const { budgetUtilization, monthExpenses } = useFinancials();

  const [limitText, setLimitText] = useState(
    budget.monthlyLimit ? String(budget.monthlyLimit) : '',
  );
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  // Keep the field in sync if the budget changes elsewhere.
  useEffect(() => {
    setLimitText(budget.monthlyLimit ? String(budget.monthlyLimit) : '');
  }, [budget.monthlyLimit]);

  const handleSave = async () => {
    const value = parseFloat(limitText);
    if (limitText.trim() === '' || Number.isNaN(value) || value < 0) {
      setError('Enter a valid amount (0 or more).');
      return;
    }
    setError('');
    setSaving(true);
    try {
      await setBudget({ monthlyLimit: value });
      notify(value > 0 ? 'Budget updated' : 'Budget cleared', 'success');
    } finally {
      setSaving(false);
    }
  };

  const { status, percentUsed, remaining, limit } = budgetUtilization;

  const barColor =
    status === 'exceeded'
      ? 'bg-red-500'
      : status === 'warning'
        ? 'bg-amber-500'
        : 'bg-green-500';

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Set budget */}
      <Card>
        <CardHeader
          title={
            <span className="flex items-center gap-2">
              <Wallet className="h-4 w-4 text-brand-500" /> Set Monthly Budget
            </span>
          }
          subtitle="Define a spending limit for the current month"
        />
        <div className="space-y-4">
          <Input
            label="Monthly limit"
            name="budget"
            type="number"
            min="0"
            step="100"
            placeholder="e.g. 50000"
            value={limitText}
            onChange={(e) => setLimitText(e.target.value)}
            error={error}
            hint="Set to 0 to remove the budget."
          />
          <Button onClick={handleSave} loading={saving}>
            Save Budget
          </Button>
        </div>
      </Card>

      {/* Utilisation */}
      <Card>
        <CardHeader
          title="Budget Utilisation"
          subtitle="How much of your budget you've used this month"
        />
        {status === 'none' ? (
          <div className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
            No budget set. Add a monthly limit to start tracking.
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                {formatCurrency(monthExpenses)}
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                of {formatCurrency(limit)}
              </span>
            </div>

            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className={cn('h-full rounded-full transition-all duration-500', barColor)}
                style={{ width: `${Math.min(percentUsed, 100)}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-slate-700 dark:text-slate-300">
                {formatPercent(percentUsed)} used
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                {remaining >= 0
                  ? `${formatCurrency(remaining)} remaining`
                  : `${formatCurrency(Math.abs(remaining))} over budget`}
              </span>
            </div>

            {/* Status banner */}
            {status === 'safe' && (
              <div className="flex items-start gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700 dark:bg-green-900/20 dark:text-green-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                You're well within budget. Keep it up!
              </div>
            )}
            {status === 'warning' && (
              <div className="flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-700 dark:bg-amber-900/20 dark:text-amber-300">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                Warning: you've used over 80% of your budget this month.
              </div>
            )}
            {status === 'exceeded' && (
              <div className="flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-300">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                Alert: you have exceeded your monthly budget!
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}
