import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  EXPENSE_CATEGORY_ORDER,
  INCOME_SOURCE_ORDER,
  type AppLabels,
} from '../i18n/labels';
import type {
  ExpenseCategory,
  IncomeSource,
  Transaction,
  TransactionCategory,
  TransactionType,
} from '../types/expense';
import {
  formatDateInput,
  getTodayDateString,
  getYesterdayDateString,
  isValidDateString,
} from '../utils/date';
import { CategoryIcon } from './CategoryIcon';

interface TransactionFormScreenProps {
  mode: 'add' | 'edit';
  type: TransactionType;
  selectedMonth: string;
  initialTransaction: Transaction | null;
  onBack: () => void;
  onSave: (data: {
    type: TransactionType;
    amount: number;
    category: TransactionCategory;
    date: string;
    note?: string;
  }) => void;
  labels: AppLabels;
}

interface FormErrors {
  amount?: string;
  category?: string;
  date?: string;
}

function getDefaultDateForMonth(selectedMonth: string): string {
  const today = getTodayDateString();
  if (today.startsWith(selectedMonth)) {
    return today;
  }
  const [yearStr, monthStr] = selectedMonth.split('-');
  const firstOfSelectedMonth = new Date(Number(yearStr), Number(monthStr) - 1, 1);
  return formatDateInput(firstOfSelectedMonth);
}

export function TransactionFormScreen({
  mode,
  type,
  selectedMonth,
  initialTransaction,
  onBack,
  onSave,
  labels,
}: TransactionFormScreenProps) {
  const [amountInput, setAmountInput] = useState(() =>
    mode === 'edit' && initialTransaction ? String(initialTransaction.amount) : ''
  );
  const [category, setCategory] = useState<TransactionCategory>(() =>
    mode === 'edit' && initialTransaction
      ? initialTransaction.category
      : type === 'income'
      ? 'salary'
      : 'groceries'
  );
  const [date, setDate] = useState(() =>
    mode === 'edit' && initialTransaction
      ? initialTransaction.date
      : getDefaultDateForMonth(selectedMonth)
  );
  const [note, setNote] = useState(() =>
    mode === 'edit' && initialTransaction ? initialTransaction.note ?? '' : ''
  );
  const [errors, setErrors] = useState<FormErrors>({});

  const amountRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (mode === 'add') {
      const timer = window.setTimeout(() => {
        amountRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [mode]);

  const isIncome = type === 'income';
  const title =
    mode === 'edit'
      ? isIncome
        ? labels.form.editIncomeTitle
        : labels.form.editExpenseTitle
      : isIncome
      ? labels.form.addIncomeTitle
      : labels.form.addExpenseTitle;

  const submitLabel =
    mode === 'edit'
      ? isIncome
        ? labels.actions.updateIncome
        : labels.actions.updateExpense
      : isIncome
      ? labels.actions.saveIncome
      : labels.actions.saveExpense;

  const handleAmountChange = (raw: string) => {
    const cleaned = raw.replace(/[^\d.]/g, '');
    const parts = cleaned.split('.');
    const normalized =
      parts.length > 2 ? `${parts[0]}.${parts.slice(1).join('')}` : cleaned;
    setAmountInput(normalized);
    if (errors.amount) {
      setErrors((prev) => ({ ...prev, amount: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    const trimmedAmount = amountInput.trim();
    const parsedAmount = Number(trimmedAmount);

    if (!trimmedAmount) {
      nextErrors.amount = labels.validation.amountRequired;
    } else if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      nextErrors.amount = labels.validation.amountMustBePositive;
    }

    if (!category) {
      nextErrors.category = labels.validation.categoryRequired;
    }

    if (!date.trim()) {
      nextErrors.date = labels.validation.dateRequired;
    } else if (!isValidDateString(date)) {
      nextErrors.date = labels.validation.dateInvalid;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const roundedAmount = Math.round(parsedAmount * 100) / 100;
    const trimmedNote = note.trim();

    onSave({
      type,
      amount: roundedAmount,
      category,
      date,
      note: trimmedNote.length > 0 ? trimmedNote : undefined,
    });
  };

  const todayStr = getTodayDateString();
  const yesterdayStr = getYesterdayDateString();

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#F4F6F8]">
      {/* Android Top App Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 pt-safe">
        <div className="h-14 px-2 flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label={labels.actions.back}
            className="min-h-[48px] min-w-[48px] flex items-center justify-center rounded-xl text-slate-900 hover:bg-slate-100 active:bg-slate-200 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 cursor-pointer"
          >
            <ArrowLeft className="w-6 h-6" aria-hidden="true" />
          </button>
          <h1 className="text-xl font-bold text-slate-900 truncate">{title}</h1>
        </div>
      </header>

      {/* Scrollable Form Content */}
      <form onSubmit={handleSubmit} noValidate className="flex-1 flex flex-col">
        <div className="flex-1 px-4 py-5 space-y-5">
          {/* Amount Field */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <label
              htmlFor="tx-amount"
              className="block text-base font-semibold text-slate-900 mb-2"
            >
              {labels.form.amountLabel}
            </label>
            <div
              className={`flex items-center rounded-xl border-2 px-4 min-h-[64px] bg-slate-50 transition-colors ${
                errors.amount
                  ? 'border-rose-600 bg-rose-50/40'
                  : 'border-slate-300 focus-within:border-teal-700 focus-within:bg-white'
              }`}
            >
              <span
                className="text-3xl font-bold text-slate-700 mr-2 select-none"
                aria-hidden="true"
              >
                {labels.currencySymbol}
              </span>
              <input
                ref={amountRef}
                id="tx-amount"
                type="text"
                inputMode="decimal"
                value={amountInput}
                onChange={(e) => handleAmountChange(e.target.value)}
                placeholder={labels.form.amountPlaceholder}
                aria-invalid={Boolean(errors.amount)}
                className="w-full bg-transparent text-3xl font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none tabular-nums py-2"
              />
            </div>
            {errors.amount && (
              <p className="mt-2 text-sm font-semibold text-rose-700" role="alert">
                {errors.amount}
              </p>
            )}
          </div>

          {/* Category / Source Field */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-base font-semibold text-slate-900 mb-3">
              {isIncome ? labels.form.incomeSourceLabel : labels.form.expenseCategoryLabel}
            </p>

            <div className="grid grid-cols-2 gap-2.5">
              {isIncome
                ? INCOME_SOURCE_ORDER.map((src: IncomeSource) => {
                    const selected = category === src;
                    return (
                      <button
                        key={src}
                        type="button"
                        onClick={() => {
                          setCategory(src);
                          if (errors.category) {
                            setErrors((prev) => ({ ...prev, category: undefined }));
                          }
                        }}
                        className={`min-h-[52px] px-3.5 py-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 cursor-pointer ${
                          selected
                            ? 'bg-emerald-700 border-emerald-700 text-white font-semibold'
                            : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 font-medium'
                        }`}
                      >
                        <CategoryIcon
                          type="income"
                          category={src}
                          className="w-5 h-5 shrink-0"
                        />
                        <span className="text-base truncate">
                          {labels.incomeSources[src]}
                        </span>
                      </button>
                    );
                  })
                : EXPENSE_CATEGORY_ORDER.map((cat: ExpenseCategory) => {
                    const selected = category === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          setCategory(cat);
                          if (errors.category) {
                            setErrors((prev) => ({ ...prev, category: undefined }));
                          }
                        }}
                        className={`min-h-[52px] px-3.5 py-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 cursor-pointer ${
                          selected
                            ? 'bg-rose-700 border-rose-700 text-white font-semibold'
                            : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 font-medium'
                        }`}
                      >
                        <CategoryIcon
                          type="expense"
                          category={cat}
                          className="w-5 h-5 shrink-0"
                        />
                        <span className="text-base truncate">
                          {labels.expenseCategories[cat]}
                        </span>
                      </button>
                    );
                  })}
            </div>

            {errors.category && (
              <p className="mt-2 text-sm font-semibold text-rose-700" role="alert">
                {errors.category}
              </p>
            )}
          </div>

          {/* Date Field */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <label
                htmlFor="tx-date"
                className="text-base font-semibold text-slate-900"
              >
                {labels.form.dateLabel}
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setDate(todayStr);
                    setErrors((prev) => ({ ...prev, date: undefined }));
                  }}
                  className={`px-3 py-1.5 min-h-[38px] rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                    date === todayStr
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  {labels.actions.today}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDate(yesterdayStr);
                    setErrors((prev) => ({ ...prev, date: undefined }));
                  }}
                  className={`px-3 py-1.5 min-h-[38px] rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                    date === yesterdayStr
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  {labels.actions.yesterday}
                </button>
              </div>
            </div>

            <input
              id="tx-date"
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                if (errors.date) {
                  setErrors((prev) => ({ ...prev, date: undefined }));
                }
              }}
              aria-invalid={Boolean(errors.date)}
              className={`w-full min-h-[52px] px-4 py-3 rounded-xl border-2 text-base font-medium text-slate-900 bg-slate-50 focus:bg-white focus:outline-none ${
                errors.date
                  ? 'border-rose-600 bg-rose-50/40'
                  : 'border-slate-300 focus:border-teal-700'
              }`}
            />
            {errors.date && (
              <p className="mt-2 text-sm font-semibold text-rose-700" role="alert">
                {errors.date}
              </p>
            )}
          </div>

          {/* Optional Note Field */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <label
              htmlFor="tx-note"
              className="block text-base font-semibold text-slate-900 mb-2"
            >
              {labels.form.noteLabel}{' '}
              <span className="font-normal text-slate-500">
                {labels.form.noteOptionalHint}
              </span>
            </label>
            <input
              id="tx-note"
              type="text"
              maxLength={120}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={
                isIncome
                  ? labels.form.notePlaceholderIncome
                  : labels.form.notePlaceholderExpense
              }
              className="w-full min-h-[52px] px-4 py-3 rounded-xl border-2 border-slate-300 bg-slate-50 focus:bg-white focus:border-teal-700 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Sticky Bottom Save Button */}
        <div className="sticky bottom-0 z-20 bg-white border-t border-slate-200 px-4 pt-3 pb-safe">
          <button
            type="submit"
            className={`w-full min-h-[56px] px-6 rounded-2xl font-bold text-lg text-white uppercase tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer ${
              isIncome
                ? 'bg-emerald-700 hover:bg-emerald-800 focus-visible:outline-emerald-800'
                : 'bg-rose-700 hover:bg-rose-800 focus-visible:outline-rose-800'
            }`}
          >
            {submitLabel}
          </button>
        </div>
      </form>
    </div>
  );
}
