import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { CategoryAggregate } from '@/types';
import { getCategoryColor } from '@/utils/constants';
import { formatCurrency, formatPercent } from '@/utils/format';
import { useChartColors } from './ChartTheme';

interface Props {
  data: CategoryAggregate[];
}

/** Donut chart of expenses by category, with a custom themed tooltip + legend. */
export function CategoryPieChart({ data }: Props) {
  const colors = useChartColors();

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row">
      <ResponsiveContainer width="100%" height={240} className="max-w-[260px]">
        <PieChart>
          <Pie
            data={data}
            dataKey="total"
            nameKey="category"
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={2}
            stroke="none"
          >
            {data.map((entry) => (
              <Cell key={entry.category} fill={getCategoryColor(entry.category)} />
            ))}
          </Pie>
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload || !payload.length) return null;
              const item = payload[0].payload as CategoryAggregate;
              return (
                <div
                  className="rounded-lg border px-3 py-2 text-xs shadow-lg"
                  style={{
                    backgroundColor: colors.tooltipBg,
                    borderColor: colors.tooltipBorder,
                    color: colors.tooltipText,
                  }}
                >
                  <p className="font-semibold">{item.category}</p>
                  <p>{formatCurrency(item.total)}</p>
                  <p className="text-slate-400">{formatPercent(item.percent)} of spending</p>
                </div>
              );
            }}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <ul className="grid w-full grid-cols-1 gap-2 sm:max-w-[220px]">
        {data.map((entry) => (
          <li key={entry.category} className="flex items-center gap-2 text-sm">
            <span
              className="h-3 w-3 shrink-0 rounded-sm"
              style={{ backgroundColor: getCategoryColor(entry.category) }}
            />
            <span className="text-slate-600 dark:text-slate-300">{entry.category}</span>
            <span className="ml-auto font-medium text-slate-900 dark:text-slate-100">
              {formatPercent(entry.percent)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
