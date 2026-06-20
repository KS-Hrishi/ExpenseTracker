import { useTheme } from '@/context/ThemeContext';

/**
 * Shared chart colours that adapt to the current theme. Recharts doesn't read
 * Tailwind classes, so we expose concrete colour values here.
 */
export function useChartColors() {
  const { theme } = useTheme();
  const dark = theme === 'dark';
  return {
    grid: dark ? '#1e293b' : '#e2e8f0',
    axis: dark ? '#94a3b8' : '#64748b',
    tooltipBg: dark ? '#0f172a' : '#ffffff',
    tooltipBorder: dark ? '#1e293b' : '#e2e8f0',
    tooltipText: dark ? '#e2e8f0' : '#0f172a',
    income: '#22c55e',
    expense: '#ef4444',
    balance: '#6366f1',
  };
}
