import { Lightbulb, TrendingUp, TrendingDown, Target, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { useFinancials } from '@/hooks/useFinancials';
import { formatCurrency, formatPercent } from '@/utils/format';

interface Insight {
  icon: LucideIcon;
  tone: string;
  text: string;
}

/**
 * Generates human-readable financial insights from the derived figures.
 * Pure presentational logic — all numbers come from useFinancials.
 */
export function FinancialInsights() {
  const {
    summary,
    comparison,
    topCategories,
    budgetUtilization,
  } = useFinancials();

  const insights: Insight[] = [];

  // Savings rate insight
  if (summary.totalIncome > 0) {
    if (summary.savingsRate >= 20) {
      insights.push({
        icon: Sparkles,
        tone: 'text-green-600 dark:text-green-400',
        text: `Great job! You're saving ${formatPercent(summary.savingsRate)} of your income — well above the 20% benchmark.`,
      });
    } else if (summary.savingsRate > 0) {
      insights.push({
        icon: Target,
        tone: 'text-amber-600 dark:text-amber-400',
        text: `Your savings rate is ${formatPercent(summary.savingsRate)}. Aiming for 20% will accelerate your goals.`,
      });
    } else {
      insights.push({
        icon: TrendingDown,
        tone: 'text-red-600 dark:text-red-400',
        text: `You're spending more than you earn. Review your top categories to find savings.`,
      });
    }
  }

  // Month-over-month insight
  if (comparison.previous > 0) {
    if (comparison.changePercent > 0) {
      insights.push({
        icon: TrendingUp,
        tone: 'text-red-600 dark:text-red-400',
        text: `Spending is up ${formatPercent(Math.abs(comparison.changePercent))} vs last month (${formatCurrency(comparison.current)} so far).`,
      });
    } else if (comparison.changePercent < 0) {
      insights.push({
        icon: TrendingDown,
        tone: 'text-green-600 dark:text-green-400',
        text: `Nice — spending is down ${formatPercent(Math.abs(comparison.changePercent))} compared to last month.`,
      });
    }
  }

  // Top category insight
  if (topCategories.length > 0) {
    const top = topCategories[0];
    insights.push({
      icon: Target,
      tone: 'text-brand-600 dark:text-brand-400',
      text: `${top.category} is your biggest expense at ${formatCurrency(top.total)} (${formatPercent(top.percent)} of spending).`,
    });
  }

  // Budget insight
  if (budgetUtilization.status === 'exceeded') {
    insights.push({
      icon: TrendingUp,
      tone: 'text-red-600 dark:text-red-400',
      text: `You've exceeded this month's budget by ${formatCurrency(Math.abs(budgetUtilization.remaining))}.`,
    });
  } else if (budgetUtilization.status === 'warning') {
    insights.push({
      icon: Target,
      tone: 'text-amber-600 dark:text-amber-400',
      text: `You've used ${formatPercent(budgetUtilization.percentUsed)} of your monthly budget. Spend carefully.`,
    });
  }

  return (
    <Card>
      <CardHeader
        title={
          <span className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-amber-500" /> Financial Insights
          </span>
        }
        subtitle="Smart observations from your data"
      />
      {insights.length === 0 ? (
        <p className="py-4 text-center text-sm text-slate-500 dark:text-slate-400">
          Add a few transactions to unlock personalised insights.
        </p>
      ) : (
        <ul className="space-y-3">
          {insights.map((insight, i) => {
            const Icon = insight.icon;
            return (
              <li key={i} className="flex items-start gap-3">
                <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${insight.tone}`} />
                <p className="text-sm text-slate-600 dark:text-slate-300">{insight.text}</p>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
