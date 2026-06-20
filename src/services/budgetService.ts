import type { Budget } from '@/types';
import { STORAGE_KEYS } from '@/utils/constants';
import { storage } from './storage';

const DEFAULT_BUDGET: Budget = { monthlyLimit: 0 };

/** Budget persistence service (single monthly limit for this version). */
export const budgetService = {
  async get(): Promise<Budget> {
    return storage.get<Budget>(STORAGE_KEYS.budget, DEFAULT_BUDGET);
  },

  async set(budget: Budget): Promise<Budget> {
    storage.set(STORAGE_KEYS.budget, budget);
    return budget;
  },
};
