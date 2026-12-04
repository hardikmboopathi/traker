import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import type { AppLabels } from '../i18n/labels';
import { formatMonthHeading } from '../utils/date';

interface MonthSelectorProps {
  selectedMonth: string;
  isCurrentMonth: boolean;
  onPreviousMonth: () => void;
  onNextMonth: () => void;
  onCurrentMonth: () => void;
  labels: AppLabels;
}

export function MonthSelector({
  selectedMonth,
  isCurrentMonth,
  onPreviousMonth,
  onNextMonth,
  onCurrentMonth,
  labels,
}: MonthSelectorProps) {
  const heading = formatMonthHeading(selectedMonth);

  return (
    <section
      aria-label="Select month"
      className="bg-white border border-slate-200 rounded-2xl px-3 py-2.5"
    >
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onPreviousMonth}
          aria-label={labels.actions.previousMonth}
          className="min-h-[48px] min-w-[48px] flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center justify-center min-w-0 px-2">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 text-center truncate max-w-full">
            {heading}
          </h2>
          {!isCurrentMonth && (
            <button
              type="button"
              onClick={onCurrentMonth}
              className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800 py-1 px-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>{labels.actions.currentMonth}</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onNextMonth}
          aria-label={labels.actions.nextMonth}
          className="min-h-[48px] min-w-[48px] flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
