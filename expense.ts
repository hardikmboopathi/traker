export type TransactionType = 'income' | 'expense';

export type IncomeSource = 'salary' | 'business' | 'pension' | 'other';

export type ExpenseCategory =
  | 'groceries'
  | 'house'
  | 'electricity'
  | 'water'
  | 'transport'
  | 'medical'
  | 'education'
  | 'shopping'
  | 'food'
  | 'other';

export type TransactionCategory = IncomeSource | ExpenseCategory;

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: TransactionCategory;
  /** Stored as YYYY-MM-DD in local time */
  date: string;
  note?: string;
  createdAt: number;
  updatedAt: number;
}

export interface CategoryBreakdownItem {
  category: ExpenseCategory;
  total: number;
  percentage: number;
  count: number;
}
