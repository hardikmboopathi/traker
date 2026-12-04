import type { ExpenseCategory, IncomeSource } from '../types/expense';

export interface AppLabels {
  appName: string;
  headerTitle: string;
  currencySymbol: string;
  nav: {
    home: string;
    history: string;
  };
  actions: {
    addIncome: string;
    addExpense: string;
    saveIncome: string;
    saveExpense: string;
    updateIncome: string;
    updateExpense: string;
    cancel: string;
    back: string;
    edit: string;
    delete: string;
    confirmDelete: string;
    previousMonth: string;
    nextMonth: string;
    currentMonth: string;
    today: string;
    yesterday: string;
    viewAllHistory: string;
  };
  dashboard: {
    income: string;
    expenses: string;
    balance: string;
    monthlySpendingTitle: string;
    noExpensesThisMonth: string;
  };
  history: {
    title: string;
    noTransactionsTitle: string;
    noTransactionsHint: string;
    entriesCount: (count: number) => string;
  };
  transactionType: {
    income: string;
    expense: string;
  };
  form: {
    addIncomeTitle: string;
    editIncomeTitle: string;
    addExpenseTitle: string;
    editExpenseTitle: string;
    amountLabel: string;
    amountPlaceholder: string;
    incomeSourceLabel: string;
    expenseCategoryLabel: string;
    dateLabel: string;
    noteLabel: string;
    noteOptionalHint: string;
    notePlaceholderIncome: string;
    notePlaceholderExpense: string;
  };
  toast: {
    incomeSaved: string;
    expenseSaved: string;
    entryUpdated: string;
    entryDeleted: string;
  };
  validation: {
    amountRequired: string;
    amountMustBePositive: string;
    dateRequired: string;
    dateInvalid: string;
    categoryRequired: string;
  };
  deleteDialog: {
    title: string;
    description: string;
  };
  incomeSources: Record<IncomeSource, string>;
  expenseCategories: Record<ExpenseCategory, string>;
}

/**
 * Centralized UI text dictionary.
 * Designed so Tamil ('ta') translations can be added directly using this same AppLabels structure.
 */
export const EN_LABELS: AppLabels = {
  appName: 'Family Expense Tracker',
  headerTitle: 'Family Expenses',
  currencySymbol: '₹',
  nav: {
    home: 'Home',
    history: 'History',
  },
  actions: {
    addIncome: '+ Add Income',
    addExpense: '+ Add Expense',
    saveIncome: 'Save Income',
    saveExpense: 'Save Expense',
    updateIncome: 'Update Income',
    updateExpense: 'Update Expense',
    cancel: 'Cancel',
    back: 'Back',
    edit: 'Edit',
    delete: 'Delete',
    confirmDelete: 'Delete',
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
    currentMonth: 'This Month',
    today: 'Today',
    yesterday: 'Yesterday',
    viewAllHistory: 'View History',
  },
  dashboard: {
    income: 'Income',
    expenses: 'Expenses',
    balance: 'Balance',
    monthlySpendingTitle: 'Monthly Spending',
    noExpensesThisMonth: 'No expenses added for this month yet.',
  },
  history: {
    title: 'Transaction History',
    noTransactionsTitle: 'No entries for this month',
    noTransactionsHint: 'Go to Home and tap "+ Add Expense" or "+ Add Income" to record an entry.',
    entriesCount: (count: number) => (count === 1 ? '1 entry' : `${count} entries`),
  },
  transactionType: {
    income: 'Income',
    expense: 'Expense',
  },
  form: {
    addIncomeTitle: 'Add Income',
    editIncomeTitle: 'Edit Income',
    addExpenseTitle: 'Add Expense',
    editExpenseTitle: 'Edit Expense',
    amountLabel: 'Amount',
    amountPlaceholder: '0',
    incomeSourceLabel: 'Source',
    expenseCategoryLabel: 'Category',
    dateLabel: 'Date',
    noteLabel: 'Note',
    noteOptionalHint: '(Optional)',
    notePlaceholderIncome: 'Example: Salary or pension',
    notePlaceholderExpense: 'Example: Vegetables or milk',
  },
  toast: {
    incomeSaved: 'Income saved',
    expenseSaved: 'Expense saved',
    entryUpdated: 'Entry updated',
    entryDeleted: 'Entry deleted',
  },
  validation: {
    amountRequired: 'Please enter an amount.',
    amountMustBePositive: 'Please enter an amount greater than ₹0.',
    dateRequired: 'Please choose a date.',
    dateInvalid: 'Please enter a valid date.',
    categoryRequired: 'Please choose a category.',
  },
  deleteDialog: {
    title: 'Delete this entry?',
    description: 'This entry will be removed from your monthly record.',
  },
  incomeSources: {
    salary: 'Salary',
    business: 'Business',
    pension: 'Pension',
    other: 'Other',
  },
  expenseCategories: {
    groceries: 'Groceries',
    house: 'House',
    electricity: 'Electricity',
    water: 'Water',
    transport: 'Transport',
    medical: 'Medical',
    education: 'Education',
    shopping: 'Shopping',
    food: 'Food',
    other: 'Other',
  },
};

export const LABELS = EN_LABELS;

export const INCOME_SOURCE_ORDER: IncomeSource[] = [
  'salary',
  'business',
  'pension',
  'other',
];

export const EXPENSE_CATEGORY_ORDER: ExpenseCategory[] = [
  'groceries',
  'house',
  'electricity',
  'water',
  'transport',
  'medical',
  'education',
  'shopping',
  'food',
  'other',
];
