/**
 * Core domain types for the Expense Tracker application.
 * Keeping these in one place gives us a single source of truth that the
 * service layer, context, hooks and components all share.
 */

/** A transaction is either money coming in (income) or going out (expense). */
export type TransactionType = 'income' | 'expense';

/** Income categories supported by the app. */
export type IncomeCategory =
  | 'Salary'
  | 'Freelancing'
  | 'Business'
  | 'Investment'
  | 'Other';

/** Expense categories supported by the app. */
export type ExpenseCategory =
  | 'Food'
  | 'Transportation'
  | 'Shopping'
  | 'Entertainment'
  | 'Bills'
  | 'Healthcare'
  | 'Education'
  | 'Travel'
  | 'Other';

/** Any category string (income or expense). */
export type Category = IncomeCategory | ExpenseCategory;

/** A single financial transaction. */
export interface Transaction {
  /** Stable unique id (uuid-like). */
  id: string;
  /** Income or expense. */
  type: TransactionType;
  /** Positive amount in the app's base currency. */
  amount: number;
  /** Category bucket (must match the transaction type). */
  category: Category;
  /** Free-text description. */
  description: string;
  /** ISO date string (YYYY-MM-DD). */
  date: string;
  /** ISO timestamp of creation. */
  createdAt: string;
  /** ISO timestamp of last update. */
  updatedAt: string;
}

/** Shape used by forms before an id/timestamps are assigned. */
export interface TransactionInput {
  type: TransactionType;
  amount: number;
  category: Category;
  description: string;
  date: string;
}

/** Monthly budget configuration. */
export interface Budget {
  /** Monthly spending limit. 0 or undefined means "no budget set". */
  monthlyLimit: number;
}

/** Aggregated dashboard figures. */
export interface FinancialSummary {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  /** Percentage of income that was saved (0–100). */
  savingsRate: number;
}

/** Budget utilisation status used to drive warnings/alerts. */
export type BudgetStatus = 'safe' | 'warning' | 'exceeded' | 'none';

export interface BudgetUtilization {
  limit: number;
  spent: number;
  remaining: number;
  /** 0–100+ (can exceed 100 when over budget). */
  percentUsed: number;
  status: BudgetStatus;
}

/** Generic data point for charts. */
export interface ChartDatum {
  name: string;
  value: number;
}

/** Monthly aggregate used by the monthly/trend charts. */
export interface MonthlyAggregate {
  /** e.g. "2026-06" */
  monthKey: string;
  /** e.g. "Jun 2026" */
  label: string;
  income: number;
  expense: number;
  balance: number;
}

/** Category aggregate used by the pie / top-categories widgets. */
export interface CategoryAggregate {
  category: Category;
  total: number;
  /** Share of the relevant total, 0–100. */
  percent: number;
}

/** Sorting options for the transactions list. */
export type SortField = 'date' | 'amount';
export type SortDirection = 'asc' | 'desc';

/** Filter state for searching / filtering transactions. */
export interface TransactionFilters {
  search: string;
  type: TransactionType | 'all';
  category: Category | 'all';
  startDate: string; // '' means no bound
  endDate: string; // '' means no bound
  sortField: SortField;
  sortDirection: SortDirection;
}

/** Toast notification model. */
export type ToastVariant = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
  duration?: number;
}

/** Theme options. */
export type Theme = 'light' | 'dark';
