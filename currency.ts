const inrWholeFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

const inrDecimalFormatter = new Intl.NumberFormat('en-IN', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Formats a numeric amount in Indian Rupees using en-IN grouping (e.g., ₹40,000 or ₹1,24,650.50).
 */
export function formatRupees(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.abs(amount) : 0;
  const isWhole = Math.abs(safeAmount - Math.round(safeAmount)) < 0.001;
  const formatted = isWhole
    ? inrWholeFormatter.format(Math.round(safeAmount))
    : inrDecimalFormatter.format(safeAmount);
  return `₹${formatted}`;
}
