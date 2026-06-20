import {
  Bar,
  BarChart,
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

/** Grouped bar chart comparing income vs expense per month. */
export function IncomeExpenseChart({ data }: { data: MonthlyAggregate[] }) {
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
        <Legend
          wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
          formatter={(value) => <span style={{ color: colors.axis }}>{value}</span>}
        />
        <Bar dataKey="income" name="Income" fill={colors.income} radius={[6, 6, 0, 0]} maxBarSize={28} />
        <Bar dataKey="expense" name="Expense" fill={colors.expense} radius={[6, 6, 0, 0]} maxBarSize={28} />
      </BarChart>
    </ResponsiveContainer>
  );
}
