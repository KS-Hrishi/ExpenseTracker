import type {
  Category,
  ExpenseCategory,
  IncomeCategory,
  TransactionType,
} from '@/types';

/** localStorage keys, namespaced to avoid collisions. */
export const STORAGE_KEYS = {
  transactions: 'expense-tracker:transactions',
  budget: 'expense-tracker:budget',
  theme: 'expense-tracker:theme',
} as const;

/** Income categories list (used for selects). */
export const INCOME_CATEGORIES: IncomeCategory[] = [
  'Salary',
  'Freelancing',
  'Business',
  'Investment',
  'Other',
];

/** Expense categories list (used for selects). */
export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Food',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Bills',
  'Healthcare',
  'Education',
  'Travel',
  'Other',
];

/** Helper to fetch the correct category list for a transaction type. */
export function getCategoriesForType(type: TransactionType): Category[] {
  return type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
}

/**
 * Stable colour per category, used consistently across pie charts, legends
 * and category badges. Falls back to a neutral colour for unknown values.
 */
export const CATEGORY_COLORS: Record<string, string> = {
  // Income
  Salary: '#16a34a',
  Freelancing: '#0d9488',
  Business: '#0891b2',
  Investment: '#2563eb',
  // Expense
  Food: '#f97316',
  Transportation: '#eab308',
  Shopping: '#ec4899',
  Entertainment: '#8b5cf6',
  Bills: '#ef4444',
  Healthcare: '#06b6d4',
  Education: '#3b82f6',
  Travel: '#14b8a6',
  // Shared
  Other: '#64748b',
};

export function getCategoryColor(category: string): string {
  return CATEGORY_COLORS[category] ?? '#64748b';
}

/** Emoji icon per category for quick visual scanning. */
export const CATEGORY_ICONS: Record<string, string> = {
  Salary: '💼',
  Freelancing: '🧑‍💻',
  Business: '🏢',
  Investment: '📈',
  Food: '🍔',
  Transportation: '🚗',
  Shopping: '🛍️',
  Entertainment: '🎬',
  Bills: '🧾',
  Healthcare: '🏥',
  Education: '🎓',
  Travel: '✈️',
  Other: '📦',
};

export function getCategoryIcon(category: string): string {
  return CATEGORY_ICONS[category] ?? '📦';
}

/** Currency configuration. Change once here to re-skin the whole app. */
export const CURRENCY = {
  locale: 'en-IN',
  code: 'INR',
  symbol: '₹',
} as const;

/** Budget thresholds (as a fraction of the limit). */
export const BUDGET_WARNING_THRESHOLD = 0.8; // 80%
