import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { MonthlyAggregate } from '@/types';
import { formatCompactCurrency } from '@/utils/format';
import { useChartColors } from './ChartTheme';
import { CurrencyTooltip } from './ChartTooltip';

/** Bar chart of expenses per month. */
export function MonthlyExpenseChart({ data }: { data: MonthlyAggregate[] }) {
  const colors = useChartColors();

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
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
        <Tooltip content={<CurrencyTooltip />} cursor={{ fill: colors.grid, opacity: 0.3 }} />
        <Bar dataKey="expense" name="Expense" fill={colors.expense} radius={[6, 6, 0, 0]} maxBarSize={48} />
      </BarChart>
    </ResponsiveContainer>
  );
}
