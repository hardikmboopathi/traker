/**
 * Returns today's date as YYYY-MM-DD in the user's local timezone.
 */
export function getTodayDateString(): string {
  const now = new Date();
  return formatDateInput(now);
}

/**
 * Returns yesterday's date as YYYY-MM-DD in the user's local timezone.
 */
export function getYesterdayDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return formatDateInput(d);
}

export function formatDateInput(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns current month key as YYYY-MM in local timezone.
 */
export function getCurrentMonthKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

/**
 * Shifts a YYYY-MM month key by delta months (-1 for previous, +1 for next).
 */
export function shiftMonthKey(monthKey: string, delta: number): string {
  const [yearStr, monthStr] = monthKey.split('-');
  const year = Number(yearStr);
  const monthIndex = Number(monthStr) - 1;
  const shifted = new Date(year, monthIndex + delta, 1);
  const nextYear = shifted.getFullYear();
  const nextMonth = String(shifted.getMonth() + 1).padStart(2, '0');
  return `${nextYear}-${nextMonth}`;
}

/**
 * Formats YYYY-MM as "December 2026".
 */
export function formatMonthHeading(monthKey: string, locale = 'en-IN'): string {
  const [yearStr, monthStr] = monthKey.split('-');
  const year = Number(yearStr);
  const monthIndex = Number(monthStr) - 1;
  const date = new Date(year, monthIndex, 1);
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/**
 * Formats YYYY-MM-DD as "04 Dec 2026".
 */
export function formatReadableDate(dateStr: string, locale = 'en-IN'): string {
  if (!isValidDateString(dateStr)) return dateStr;
  const [yearStr, monthStr, dayStr] = dateStr.split('-');
  const date = new Date(Number(yearStr), Number(monthStr) - 1, Number(dayStr));
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

/**
 * Validates strictly YYYY-MM-DD calendar date (e.g., rejects 2026-02-30).
 */
export function isValidDateString(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return false;
  }
  const [yearStr, monthStr, dayStr] = dateStr.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }

  const reconstructed = new Date(year, month - 1, day);
  return (
    reconstructed.getFullYear() === year &&
    reconstructed.getMonth() === month - 1 &&
    reconstructed.getDate() === day
  );
}

/**
 * Extracts YYYY-MM from a YYYY-MM-DD date string.
 */
export function getMonthKeyFromDate(dateStr: string): string {
  return dateStr.slice(0, 7);
}
