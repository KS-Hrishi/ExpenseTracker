import type { Transaction, TransactionInput } from '@/types';
import { STORAGE_KEYS } from '@/utils/constants';
import { generateId } from '@/utils/id';
import { storage } from './storage';

/**
 * Transaction CRUD service.
 *
 * This is the single gateway between the app and the persistence layer.
 * Every method returns the *full* updated list so callers (the context/store)
 * can keep their state perfectly in sync with what's on disk.
 *
 * The async signatures are intentional: today they resolve instantly against
 * localStorage, but they mean swapping in a real backend later requires no
 * changes to calling code.
 */
export const transactionService = {
  /** Return all transactions, most recent first. */
  async getAll(): Promise<Transaction[]> {
    const list = storage.get<Transaction[]>(STORAGE_KEYS.transactions, []);
    return [...list].sort((a, b) => b.date.localeCompare(a.date));
  },

  /** Persist the entire list (used internally and for seeding/imports). */
  async saveAll(transactions: Transaction[]): Promise<Transaction[]> {
    storage.set(STORAGE_KEYS.transactions, transactions);
    return transactions;
  },

  /** Create a new transaction and return the updated list. */
  async create(input: TransactionInput): Promise<Transaction[]> {
    const now = new Date().toISOString();
    const transaction: Transaction = {
      ...input,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    };
    const current = storage.get<Transaction[]>(STORAGE_KEYS.transactions, []);
    const updated = [transaction, ...current];
    return this.saveAll(updated);
  },

  /** Update an existing transaction by id and return the updated list. */
  async update(id: string, input: TransactionInput): Promise<Transaction[]> {
    const current = storage.get<Transaction[]>(STORAGE_KEYS.transactions, []);
    const updated = current.map((t) =>
      t.id === id
        ? { ...t, ...input, updatedAt: new Date().toISOString() }
        : t,
    );
    return this.saveAll(updated);
  },

  /** Delete a transaction by id and return the updated list. */
  async remove(id: string): Promise<Transaction[]> {
    const current = storage.get<Transaction[]>(STORAGE_KEYS.transactions, []);
    const updated = current.filter((t) => t.id !== id);
    return this.saveAll(updated);
  },

  /** Remove every transaction. */
  async clear(): Promise<Transaction[]> {
    return this.saveAll([]);
  },
};
