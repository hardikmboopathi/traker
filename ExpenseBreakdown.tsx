import type { AppLabels } from '../i18n/labels';
import type { CategoryBreakdownItem } from '../types/expense';
import { formatRupees } from '../utils/currency';
import { CategoryIcon } from './CategoryIcon';

interface ExpenseBreakdownProps {
  items: CategoryBreakdownItem[];
  labels: AppLabels;
}

export function ExpenseBreakdown({ items, labels }: ExpenseBreakdownProps) {
  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
      <h3 className="text-base font-bold text-slate-900 mb-3">
        {labels.dashboard.monthlySpendingTitle}
      </h3>

      {items.length === 0 ? (
        <p className="text-base text-slate-600 py-2">
          {labels.dashboard.noExpensesThisMonth}
        </p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {items.map((item) => (
            <li
              key={item.category}
              className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                  <CategoryIcon
                    type="expense"
                    category={item.category}
                    className="w-5 h-5"
                  />
                </div>
                <span className="text-base font-semibold text-slate-900 truncate">
                  {labels.expenseCategories[item.category]}
                </span>
              </div>

              <span className="text-lg font-bold text-slate-900 tabular-nums whitespace-nowrap shrink-0">
                {formatRupees(item.total)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
