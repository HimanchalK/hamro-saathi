// lib/date.ts
// Responsibility: calendar days in the device's own timezone. Slicing an ISO
// string gives the UTC day, which in Nepal (UTC+5:45) is wrong until 5:45am.

export function localDay(date: Date | string = new Date()): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

export function daysAgo(days: number): Date {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d;
}
