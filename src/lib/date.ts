// Dates are plain YYYY-MM-DD strings; door n of a calendar opens on
// start + (n - 1) days, judged in the calendar's own time zone.

export function todayIn(tz: string, now: Date = new Date()): string {
  try {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
    const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
    return `${get("year")}-${get("month")}-${get("day")}`;
  } catch {
    return now.toISOString().slice(0, 10);
  }
}

export function browserTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Bucharest";
  } catch {
    return "Europe/Bucharest";
  }
}

export function isYmd(s: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(s);
}

function toUtcMs(ymd: string): number {
  const [y, m, d] = ymd.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

// Whole days from a to b (negative when b is before a).
export function daysBetween(a: string, b: string): number {
  return Math.round((toUtcMs(b) - toUtcMs(a)) / 86400000);
}

export function addDays(ymd: string, n: number): string {
  return new Date(toUtcMs(ymd) + n * 86400000).toISOString().slice(0, 10);
}

export function canOpen(day: number, start: string, today: string): boolean {
  return daysBetween(start, today) >= day - 1;
}

// Days until the first door opens; 0 once it has.
export function daysUntilStart(start: string, today: string): number {
  return Math.max(0, daysBetween(today, start));
}

// Default start for a new calendar: 1 December of the current season, so
// door n always matches December n and the doors already passed are open.
// After Christmas Eve the next December is the sensible default.
export function defaultStart(today: string): string {
  const y = Number(today.slice(0, 4));
  return today > `${y}-12-24` ? `${y + 1}-12-01` : `${y}-12-01`;
}
