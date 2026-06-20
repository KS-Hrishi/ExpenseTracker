import { format, subDays } from 'date-fns';
import type { Transaction, TransactionInput } from '@/types';
import { generateId } from './id';

/**
 * A small, realistic set of demo transactions spread over the last ~75 days,
 * useful for first-run exploration. Dates are computed relative to "today" so
 * the data always looks current.
 */
const TEMPLATE: Array<Omit<TransactionInput, 'date'> & { daysAgo: number }> = [
  { type: 'income', amount: 75000, category: 'Salary', description: 'Monthly salary', daysAgo: 2 },
  { type: 'income', amount: 12000, category: 'Freelancing', description: 'Logo design project', daysAgo: 9 },
  { type: 'income', amount: 5000, category: 'Investment', description: 'Dividend payout', daysAgo: 20 },
  { type: 'expense', amount: 1800, category: 'Food', description: 'Groceries', daysAgo: 1 },
  { type: 'expense', amount: 650, category: 'Food', description: 'Dinner with friends', daysAgo: 3 },
  { type: 'expense', amount: 2200, category: 'Bills', description: 'Electricity bill', daysAgo: 4 },
  { type: 'expense', amount: 999, category: 'Entertainment', description: 'Streaming subscriptions', daysAgo: 5 },
  { type: 'expense', amount: 3500, category: 'Shopping', description: 'New running shoes', daysAgo: 7 },
  { type: 'expense', amount: 1200, category: 'Transportation', description: 'Fuel', daysAgo: 8 },
  { type: 'expense', amount: 450, category: 'Healthcare', description: 'Pharmacy', daysAgo: 12 },
  { type: 'expense', amount: 7800, category: 'Travel', description: 'Weekend trip', daysAgo: 15 },
  { type: 'expense', amount: 2500, category: 'Education', description: 'Online course', daysAgo: 22 },
  { type: 'income', amount: 75000, category: 'Salary', description: 'Monthly salary', daysAgo: 33 },
  { type: 'expense', amount: 1750, category: 'Food', description: 'Groceries', daysAgo: 34 },
  { type: 'expense', amount: 2100, category: 'Bills', description: 'Internet & phone', daysAgo: 36 },
  { type: 'expense', amount: 4200, category: 'Shopping', description: 'Home essentials', daysAgo: 40 },
  { type: 'expense', amount: 1300, category: 'Transportation', description: 'Cab rides', daysAgo: 45 },
  { type: 'income', amount: 75000, category: 'Salary', description: 'Monthly salary', daysAgo: 63 },
  { type: 'expense', amount: 5400, category: 'Entertainment', description: 'Concert tickets', daysAgo: 66 },
  { type: 'expense', amount: 2000, category: 'Food', description: 'Groceries', daysAgo: 70 },
];

/** Build a fresh set of sample transactions with current ids/timestamps. */
export function buildSampleTransactions(): Transaction[] {
  const now = new Date();
  return TEMPLATE.map(({ daysAgo, ...rest }) => {
    const iso = format(subDays(now, daysAgo), 'yyyy-MM-dd');
    const timestamp = new Date().toISOString();
    return {
      ...rest,
      id: generateId(),
      date: iso,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
  });
}
