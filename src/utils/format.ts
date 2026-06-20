import { format, parseISO } from 'date-fns';
import { CURRENCY } from './constants';

/** Format a number as currency using the configured locale/code. */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat(CURRENCY.locale, {
    style: 'currency',
    currency: CURRENCY.code,
    maximumFractionDigits: 2,
  }).format(value);
}

/** Compact currency for tight spaces, e.g. ₹12.3K. */
export function formatCompactCurrency(value: number): string {
  return new Intl.NumberFormat(CURRENCY.locale, {
    style: 'currency',
    currency: CURRENCY.code,
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

/** Format a percentage value (already 0–100) with a single decimal. */
export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}

/** Format an ISO date (YYYY-MM-DD) for display, e.g. "20 Jun 2026". */
export function formatDate(isoDate: string): string {
  try {
    return format(parseISO(isoDate), 'dd MMM yyyy');
  } catch {
    return isoDate;
  }
}

/** Short date, e.g. "20 Jun". */
export function formatShortDate(isoDate: string): string {
  try {
    return format(parseISO(isoDate), 'dd MMM');
  } catch {
    return isoDate;
  }
}

/** Today as an ISO date string (YYYY-MM-DD), local time. */
export function todayISO(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

/** Convert "2026-06" month key into a friendly label "Jun 2026". */
export function monthKeyToLabel(monthKey: string): string {
  try {
    return format(parseISO(`${monthKey}-01`), 'MMM yyyy');
  } catch {
    return monthKey;
  }
}

/** Capitalise the first character of a string. */
export function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
