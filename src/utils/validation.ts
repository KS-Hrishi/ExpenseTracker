import type { TransactionInput } from '@/types';
import { getCategoriesForType } from './constants';

export type ValidationErrors = Partial<Record<keyof TransactionInput, string>>;

/**
 * Validate a transaction form input. Returns a map of field → error message.
 * An empty object means the input is valid.
 */
export function validateTransaction(input: TransactionInput): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.amount || Number.isNaN(input.amount)) {
    errors.amount = 'Amount is required.';
  } else if (input.amount <= 0) {
    errors.amount = 'Amount must be greater than zero.';
  } else if (input.amount > 1_000_000_000) {
    errors.amount = 'Amount is unrealistically large.';
  }

  if (!input.category) {
    errors.category = 'Please choose a category.';
  } else if (!getCategoriesForType(input.type).includes(input.category)) {
    errors.category = 'Category does not match the transaction type.';
  }

  if (!input.description || input.description.trim().length === 0) {
    errors.description = 'Description is required.';
  } else if (input.description.length > 120) {
    errors.description = 'Description must be 120 characters or fewer.';
  }

  if (!input.date) {
    errors.date = 'Date is required.';
  } else if (Number.isNaN(Date.parse(input.date))) {
    errors.date = 'Date is invalid.';
  }

  return errors;
}

/** True when there are no validation errors. */
export function isValid(errors: ValidationErrors): boolean {
  return Object.keys(errors).length === 0;
}
