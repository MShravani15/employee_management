
export function toIsoDate(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0'); // 1..12 -> 01..12
  const day = String(d.getDate()).padStart(2, '0');        // 1..31 -> 01..31
  return `${year}-${month}-${day}`;
}

/** 135 -> "02:15" */
export function minutesToHHMM(mins?: number): string {
  if (mins == null) return '--:--';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
}

/** "March 2026" (uses local locale) */
export function monthLabel(year: number, month: number): string {
  // month: 1..12
  return new Date(year, month - 1, 1).toLocaleString(undefined, {
    month: 'long',
    year: 'numeric'
  });
}

/** Number of days in year-month (month: 1..12). */
export function daysInMonth(year: number, month: number): number {
  // JS trick: day 0 of next month = last day of current month
  return new Date(year, month, 0).getDate();
}

/** Day-of-week (0=Sun..6=Sat) of the 1st day of the given month/year. */
export function startDow(year: number, month: number): number {
  return new Date(year, month - 1, 1).getDay();
}

/** Build a local 'YYYY-MM-DD' string for exact calendar keys (NO UTC). */
export function formatYMD(year: number, month: number, day: number): string {
  const mm = String(month).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}-${mm}-${dd}`;
}

/** Extract DD from 'YYYY-MM-DD' as a number. */
export function dayFromYMD(ymd: string): number {
  return Number(ymd.slice(8, 10));
}

/** Optional helpers for month navigation. */
export function prevMonth(year: number, month: number): { year: number; month: number } {
  // month is 1..12
  if (month === 1) return { year: year - 1, month: 12 };
  return { year, month: month - 1 };
}

export function nextMonth(year: number, month: number): { year: number; month: number } {
  if (month === 12) return { year: year + 1, month: 1 };
  return { year, month: month + 1 };
}
