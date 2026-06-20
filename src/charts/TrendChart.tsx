import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { MonthlyAggregate } from '@/types';
import { formatCompactCurrency } from '@/utils/format';
import { useChartColors } from './ChartTheme';
import { CurrencyTooltip } from './ChartTooltip';

/** Area chart showing spending / income trends over time. */
export function TrendChart({ data }: { data: MonthlyAggregate[] }) {
  const colors = useChartColors();

  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={colors.income} stopOpacity={0.35} />
            <stop offset="95%" stopColor={colors.income} stopOpacity={0} />
          </linearGradient>
          <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={colors.expense} stopOpacity={0.35} />
            <stop offset="95%" stopColor={colors.expense} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} vertical={false} />
        <XAxis
          dataKey="label"
          tick={{ fill: colors.axis, fontSize: 12 }}
          tickLine={false}
          axisLine={{ stroke: colors.grid }}
        />
        <YAxis
          tick={{ fill: colors.axis, fontSize: 12 }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => formatCompactCurrency(Number(v))}
          width={70}
        />
        <Tooltip content={<CurrencyTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
          formatter={(value) => <span style={{ color: colors.axis }}>{value}</span>}
        />
        <Area
          type="monotone"
          dataKey="income"
          name="Income"
          stroke={colors.income}
          strokeWidth={2}
          fill="url(#incomeGradient)"
        />
        <Area
          type="monotone"
          dataKey="expense"
          name="Expense"
          stroke={colors.expense}
          strokeWidth={2}
          fill="url(#expenseGradient)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
