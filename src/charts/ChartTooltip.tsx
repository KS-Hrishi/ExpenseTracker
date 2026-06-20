import type { TooltipProps } from 'recharts';
import { formatCurrency } from '@/utils/format';
import { useChartColors } from './ChartTheme';

/** Shared themed tooltip for currency-valued charts. */
export function CurrencyTooltip({ active, payload, label }: TooltipProps<number, string>) {
  const colors = useChartColors();
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div
      className="rounded-lg border px-3 py-2 text-xs shadow-lg"
      style={{
        backgroundColor: colors.tooltipBg,
        borderColor: colors.tooltipBorder,
        color: colors.tooltipText,
      }}
    >
      {label && <p className="mb-1 font-semibold">{label}</p>}
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="capitalize">{entry.name}:</span>
          <span className="font-medium">{formatCurrency(Number(entry.value))}</span>
        </div>
      ))}
    </div>
  );
}
