import { useEffect } from 'react';
import type { AppLabels } from '../i18n/labels';
import type { Transaction } from '../types/expense';
import { formatRupees } from '../utils/currency';
import { formatReadableDate } from '../utils/date';
import { getTransactionCategoryLabel } from './TransactionList';

interface ConfirmDeleteModalProps {
  transaction: Transaction | null;
  onCancel: () => void;
  onConfirm: () => void;
  labels: AppLabels;
}

export function ConfirmDeleteModal({
  transaction,
  onCancel,
  onConfirm,
  labels,
}: ConfirmDeleteModalProps) {
  useEffect(() => {
    if (!transaction) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [transaction, onCancel]);

  if (!transaction) return null;

  const categoryLabel = getTransactionCategoryLabel(transaction, labels);
  const amountLabel = formatRupees(transaction.amount);
  const dateLabel = formatReadableDate(transaction.date);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onCancel();
        }
      }}
    >
      <div className="w-full max-w-sm bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="space-y-2">
          <h2 id="delete-dialog-title" className="text-xl font-bold text-slate-900">
            {labels.deleteDialog.title}
          </h2>
          <p className="text-base text-slate-700 font-medium">
            {categoryLabel} · <span className="tabular-nums">{amountLabel}</span> · {dateLabel}
          </p>
          <p className="text-sm text-slate-600">
            {labels.deleteDialog.description}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[48px] px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-base transition-colors cursor-pointer"
          >
            {labels.actions.cancel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[48px] px-4 rounded-xl bg-rose-700 hover:bg-rose-800 text-white font-semibold text-base transition-colors cursor-pointer"
          >
            {labels.actions.confirmDelete}
          </button>
        </div>
      </div>
    </div>
  );
}
