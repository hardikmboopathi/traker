import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Home, ReceiptText } from 'lucide-react';
import { ConfirmDeleteModal } from './components/ConfirmDeleteModal';
import { ExpenseBreakdown } from './components/ExpenseBreakdown';
import { MonthSelector } from './components/MonthSelector';
import { SummaryCard } from './components/SummaryCard';
import { TransactionFormScreen } from './components/TransactionFormScreen';
import { TransactionList } from './components/TransactionList';
import { LABELS } from './i18n/labels';
import type {
  CategoryBreakdownItem,
  ExpenseCategory,
  Transaction,
  TransactionCategory,
  TransactionType,
} from './types/expense';
import {
  getCurrentMonthKey,
  getMonthKeyFromDate,
  shiftMonthKey,
} from './utils/date';
import {
  generateTransactionId,
  loadTransactions,
  saveTransactions,
} from './utils/storage';

type AppScreen =
  | { name: 'home' }
  | { name: 'history' }
  | { name: 'form'; mode: 'add' | 'edit'; type: TransactionType; transaction: Transaction | null; returnTo: 'home' | 'history' };

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => loadTransactions());
  const [selectedMonth, setSelectedMonth] = useState<string>(() => getCurrentMonthKey());
  const [screen, setScreen] = useState<AppScreen>({ name: 'home' });
  const [pendingDelete, setPendingDelete] = useState<Transaction | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(message);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2600);
  };

  const currentMonthKey = getCurrentMonthKey();
  const isCurrentMonth = selectedMonth === currentMonthKey;

  const monthTransactions = useMemo(() => {
    return transactions
      .filter((tx) => getMonthKeyFromDate(tx.date) === selectedMonth)
      .sort((a, b) => {
        if (a.date !== b.date) {
          return b.date.localeCompare(a.date);
        }
        return b.createdAt - a.createdAt;
      });
  }, [transactions, selectedMonth]);

  const { totalIncome, totalExpenses, remainingBalance, expenseBreakdown } = useMemo(() => {
    let income = 0;
    let expenses = 0;
    const categoryTotals = new Map<ExpenseCategory, { total: number; count: number }>();

    for (const tx of monthTransactions) {
      if (tx.type === 'income') {
        income += tx.amount;
      } else {
        expenses += tx.amount;
        const cat = tx.category as ExpenseCategory;
        const existing = categoryTotals.get(cat);
        if (existing) {
          existing.total += tx.amount;
          existing.count += 1;
        } else {
          categoryTotals.set(cat, { total: tx.amount, count: 1 });
        }
      }
    }

    const breakdown: CategoryBreakdownItem[] = Array.from(categoryTotals.entries())
      .map(([category, data]) => ({
        category,
        total: data.total,
        count: data.count,
        percentage: expenses > 0 ? (data.total / expenses) * 100 : 0,
      }))
      .sort((a, b) => b.total - a.total);

    return {
      totalIncome: income,
      totalExpenses: expenses,
      remainingBalance: income - expenses,
      expenseBreakdown: breakdown,
    };
  }, [monthTransactions]);

  const handleOpenAdd = (type: TransactionType) => {
    setScreen({
      name: 'form',
      mode: 'add',
      type,
      transaction: null,
      returnTo: 'home',
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenEdit = (transaction: Transaction) => {
    setScreen({
      name: 'form',
      mode: 'edit',
      type: transaction.type,
      transaction,
      returnTo: 'history',
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSaveTransaction = (data: {
    type: TransactionType;
    amount: number;
    category: TransactionCategory;
    date: string;
    note?: string;
  }) => {
    if (screen.name !== 'form') return;
    const now = Date.now();
    const isEdit = screen.mode === 'edit' && screen.transaction !== null;

    if (isEdit && screen.transaction) {
      const targetId = screen.transaction.id;
      setTransactions((prev) =>
        prev.map((tx) =>
          tx.id === targetId
            ? {
                ...tx,
                type: data.type,
                amount: data.amount,
                category: data.category,
                date: data.date,
                note: data.note,
                updatedAt: now,
              }
            : tx
        )
      );
      showToast(LABELS.toast.entryUpdated);
    } else {
      const newTx: Transaction = {
        id: generateTransactionId(),
        type: data.type,
        amount: data.amount,
        category: data.category,
        date: data.date,
        note: data.note,
        createdAt: now,
        updatedAt: now,
      };
      setTransactions((prev) => [newTx, ...prev]);
      showToast(
        data.type === 'income' ? LABELS.toast.incomeSaved : LABELS.toast.expenseSaved
      );
    }

    const savedMonth = getMonthKeyFromDate(data.date);
    if (savedMonth !== selectedMonth) {
      setSelectedMonth(savedMonth);
    }

    setScreen(screen.returnTo === 'home' ? { name: 'home' } : { name: 'history' });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleConfirmDelete = () => {
    if (!pendingDelete) return;
    const idToDelete = pendingDelete.id;
    setTransactions((prev) => prev.filter((tx) => tx.id !== idToDelete));
    setPendingDelete(null);
    showToast(LABELS.toast.entryDeleted);
  };

  const handleTabChange = (tab: 'home' | 'history') => {
    setScreen(tab === 'home' ? { name: 'home' } : { name: 'history' });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="w-full max-w-[440px] mx-auto min-h-[100dvh] bg-[#F4F6F8] sm:border-x sm:border-slate-200 flex flex-col relative overflow-x-hidden">
      {screen.name === 'form' ? (
        <TransactionFormScreen
          mode={screen.mode}
          type={screen.type}
          selectedMonth={selectedMonth}
          initialTransaction={screen.transaction}
          onBack={() =>
            setScreen(screen.returnTo === 'home' ? { name: 'home' } : { name: 'history' })
          }
          onSave={handleSaveTransaction}
          labels={LABELS}
        />
      ) : (
        <>
          {/* Compact Mobile Header */}
          <header className="bg-white border-b border-slate-200 px-4 pt-safe">
            <div className="h-14 flex items-center justify-between">
              <h1 className="text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap">
                {LABELS.headerTitle}
              </h1>
            </div>
          </header>

          {/* Main Scrollable Content */}
          <main className="flex-1 px-4 pt-4 pb-24 space-y-4">
            <MonthSelector
              selectedMonth={selectedMonth}
              isCurrentMonth={isCurrentMonth}
              onPreviousMonth={() => setSelectedMonth((m) => shiftMonthKey(m, -1))}
              onNextMonth={() => setSelectedMonth((m) => shiftMonthKey(m, 1))}
              onCurrentMonth={() => setSelectedMonth(getCurrentMonthKey())}
              labels={LABELS}
            />

            {screen.name === 'home' ? (
              <>
                <SummaryCard
                  totalIncome={totalIncome}
                  totalExpenses={totalExpenses}
                  remainingBalance={remainingBalance}
                  onAddExpense={() => handleOpenAdd('expense')}
                  onAddIncome={() => handleOpenAdd('income')}
                  labels={LABELS}
                />

                <ExpenseBreakdown items={expenseBreakdown} labels={LABELS} />
              </>
            ) : (
              <TransactionList
                transactions={monthTransactions}
                onEdit={handleOpenEdit}
                onDeleteRequest={setPendingDelete}
                labels={LABELS}
              />
            )}
          </main>

          {/* Success Toast Confirmation */}
          {toastMessage && (
            <div
              role="status"
              aria-live="polite"
              className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-[408px] pointer-events-none flex justify-center"
            >
              <div className="bg-slate-900 text-white px-4 py-3 rounded-xl flex items-center gap-2.5 text-base font-medium shadow-md">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>{toastMessage}</span>
              </div>
            </div>
          )}

          {/* Android-Style Fixed Bottom Navigation Bar */}
          <nav
            aria-label="Main navigation"
            className="fixed bottom-0 left-0 right-0 z-30 flex justify-center pointer-events-none"
          >
            <div className="w-full max-w-[440px] bg-white border-t border-slate-200 grid grid-cols-2 h-16 pb-safe pointer-events-auto">
              <button
                type="button"
                onClick={() => handleTabChange('home')}
                aria-current={screen.name === 'home' ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-1 min-h-[48px] transition-colors cursor-pointer ${
                  screen.name === 'home'
                    ? 'text-teal-700 font-bold'
                    : 'text-slate-600 hover:text-slate-900 font-medium'
                }`}
              >
                <Home className="w-6 h-6" aria-hidden="true" />
                <span className="text-xs leading-none">{LABELS.nav.home}</span>
              </button>

              <button
                type="button"
                onClick={() => handleTabChange('history')}
                aria-current={screen.name === 'history' ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-1 min-h-[48px] transition-colors cursor-pointer ${
                  screen.name === 'history'
                    ? 'text-teal-700 font-bold'
                    : 'text-slate-600 hover:text-slate-900 font-medium'
                }`}
              >
                <ReceiptText className="w-6 h-6" aria-hidden="true" />
                <span className="text-xs leading-none">{LABELS.nav.history}</span>
              </button>
            </div>
          </nav>
        </>
      )}

      <ConfirmDeleteModal
        transaction={pendingDelete}
        onCancel={() => setPendingDelete(null)}
        onConfirm={handleConfirmDelete}
        labels={LABELS}
      />
    </div>
  );
}
