import { ArrowDownLeft, ArrowUpRight, Plus, Wallet } from 'lucide-react';
import type { AppLabels } from '../i18n/labels';
import { formatRupees } from '../utils/currency';

interface SummaryCardProps {
  totalIncome: number;
  totalExpenses: number;
  remainingBalance: number;
  onAddExpense: () => void;
  onAddIncome: () => void;
  labels: AppLabels;
}

export function SummaryCard({
  totalIncome,
  totalExpenses,
  remainingBalance,
  onAddExpense,
  onAddIncome,
  labels,
}: SummaryCardProps) {
  const isNegative = remainingBalance < 0;

  return (
    <section aria-label="Monthly summary" className="space-y-3">
      {/* Three Large Summary Cards */}
      <div className="space-y-2.5">
        {/* Income Card */}
        <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <ArrowDownLeft className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className="text-base font-semibold text-slate-700">
              {labels.dashboard.income}
            </span>
          </div>
          <span className="text-2xl font-extrabold text-emerald-700 tabular-nums whitespace-nowrap">
            {formatRupees(totalIncome)}
          </span>
        </div>

        {/* Expenses Card */}
        <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center shrink-0">
              <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className="text-base font-semibold text-slate-700">
              {labels.dashboard.expenses}
            </span>
          </div>
          <span className="text-2xl font-extrabold text-rose-700 tabular-nums whitespace-nowrap">
            {formatRupees(totalExpenses)}
          </span>
        </div>

        {/* Balance Card */}
        <div className="bg-white border border-slate-200 rounded-2xl px-4 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                isNegative
                  ? 'bg-rose-50 text-rose-700'
                  : 'bg-teal-50 text-teal-700'
              }`}
            >
              <Wallet className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className="text-base font-bold text-slate-900">
              {labels.dashboard.balance}
            </span>
          </div>
          <span
            className={`text-2xl font-extrabold tabular-nums whitespace-nowrap ${
              isNegative ? 'text-rose-700' : 'text-slate-900'
            }`}
          >
            {isNegative
              ? `-${formatRupees(remainingBalance)}`
              : formatRupees(remainingBalance)}
          </span>
        </div>
      </div>

      {/* Large Thumb-Friendly Action Buttons */}
      <div className="grid grid-cols-2 gap-3 pt-1">
        <button
          type="button"
          onClick={onAddExpense}
          className="min-h-[54px] px-3 py-3 rounded-2xl bg-rose-700 hover:bg-rose-800 active:scale-[0.98] text-white font-semibold text-base flex items-center justify-center gap-1.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-800 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Add Expense</span>
        </button>

        <button
          type="button"
          onClick={onAddIncome}
          className="min-h-[54px] px-3 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 active:scale-[0.98] text-white font-semibold text-base flex items-center justify-center gap-1.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Add Income</span>
        </button>
      </div>
    </section>
  );
}
