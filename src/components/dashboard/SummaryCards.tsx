import {
  TrendingUp,
  TrendingDown,
  Wallet,
  PiggyBank,
  type LucideIcon,
} from 'lucide-react';
import type { FinancialSummary } from '@/types';
import { Card } from '@/components/ui/Card';
import { formatCurrency, formatPercent } from '@/utils/format';
import { cn } from '@/utils/cn';

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  accent: string;
  iconBg: string;
  hint?: string;
}

function StatCard({ label, value, icon: Icon, accent, iconBg, hint }: StatCardProps) {
  return (
    <Card className="flex items-center gap-4 hover:shadow-card-hover">
      <div className={cn('flex h-12 w-12 shrink-0 items-center justify-center rounded-xl', iconBg)}>
        <Icon className={cn('h-6 w-6', accent)} />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
        <p className="truncate text-xl font-bold text-slate-900 dark:text-slate-100">{value}</p>
        {hint && <p className="text-xs text-slate-400">{hint}</p>}
      </div>
    </Card>
  );
}

/** The four headline figures of the dashboard. */
export function SummaryCards({ summary }: { summary: FinancialSummary }) {
  const balancePositive = summary.balance >= 0;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Total Income"
        value={formatCurrency(summary.totalIncome)}
        icon={TrendingUp}
        accent="text-green-600 dark:text-green-400"
        iconBg="bg-green-100 dark:bg-green-900/30"
      />
      <StatCard
        label="Total Expenses"
        value={formatCurrency(summary.totalExpenses)}
        icon={TrendingDown}
        accent="text-red-600 dark:text-red-400"
        iconBg="bg-red-100 dark:bg-red-900/30"
      />
      <StatCard
        label="Current Balance"
        value={formatCurrency(summary.balance)}
        icon={Wallet}
        accent={
          balancePositive
            ? 'text-brand-600 dark:text-brand-400'
            : 'text-amber-600 dark:text-amber-400'
        }
        iconBg={balancePositive ? 'bg-brand-100 dark:bg-brand-900/30' : 'bg-amber-100 dark:bg-amber-900/30'}
        hint={balancePositive ? 'You are in the green' : 'Spending exceeds income'}
      />
      <StatCard
        label="Savings Rate"
        value={formatPercent(summary.savingsRate)}
        icon={PiggyBank}
        accent="text-teal-600 dark:text-teal-400"
        iconBg="bg-teal-100 dark:bg-teal-900/30"
        hint="of total income saved"
      />
    </div>
  );
}
