import { Pencil, Trash2 } from 'lucide-react';
import type { AppLabels } from '../i18n/labels';
import type { ExpenseCategory, IncomeSource, Transaction } from '../types/expense';
import { formatRupees } from '../utils/currency';
import { formatReadableDate } from '../utils/date';
import { CategoryIcon } from './CategoryIcon';

interface TransactionListProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDeleteRequest: (transaction: Transaction) => void;
  labels: AppLabels;
}

export function getTransactionCategoryLabel(
  transaction: Transaction,
  labels: AppLabels
): string {
  if (transaction.type === 'income') {
    return (
      labels.incomeSources[transaction.category as IncomeSource] ??
      labels.incomeSources.other
    );
  }
  return (
    labels.expenseCategories[transaction.category as ExpenseCategory] ??
    labels.expenseCategories.other
  );
}

export function TransactionList({
  transactions,
  onEdit,
  onDeleteRequest,
  labels,
}: TransactionListProps) {
  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
      <div className="flex items-baseline justify-between gap-3 mb-3">
        <h3 className="text-base font-bold text-slate-900">
          {labels.history.title}
        </h3>
        {transactions.length > 0 && (
          <span className="text-sm font-medium text-slate-600 whitespace-nowrap shrink-0">
            {labels.history.entriesCount(transactions.length)}
          </span>
        )}
      </div>

      {transactions.length === 0 ? (
        <div className="py-8 text-center space-y-2">
          <p className="text-lg font-semibold text-slate-800">
            {labels.history.noTransactionsTitle}
          </p>
          <p className="text-base text-slate-600 max-w-xs mx-auto">
            {labels.history.noTransactionsHint}
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {transactions.map((tx) => {
            const isIncome = tx.type === 'income';
            const categoryLabel = getTransactionCategoryLabel(tx, labels);
            const dateLabel = formatReadableDate(tx.date);

            return (
              <li key={tx.id} className="py-3.5 first:pt-1 last:pb-1">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                        isIncome
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-rose-50 text-rose-700'
                      }`}
                    >
                      <CategoryIcon
                        type={tx.type}
                        category={tx.category}
                        className="w-5 h-5"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-base font-bold text-slate-900 truncate">
                        {categoryLabel}
                      </p>
                      <p className="text-sm text-slate-600 mt-0.5">
                        {dateLabel}
                      </p>
                      {tx.note && (
                        <p className="text-sm text-slate-700 break-words mt-1">
                          {tx.note}
                        </p>
                      )}
                      <p
                        className={`mt-1 text-lg font-extrabold tabular-nums ${
                          isIncome ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {isIncome ? '+' : '-'} {formatRupees(tx.amount)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => onEdit(tx)}
                      aria-label={`${labels.actions.edit} ${categoryLabel}`}
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 active:bg-slate-200 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 cursor-pointer"
                    >
                      <Pencil className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteRequest(tx)}
                      aria-label={`${labels.actions.delete} ${categoryLabel}`}
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-600 hover:text-rose-700 hover:bg-rose-50 active:bg-rose-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 cursor-pointer"
                    >
                      <Trash2 className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
