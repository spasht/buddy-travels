export function getTodayInputDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatDisplayDate(dateStr: string): string {
  if (!dateStr) return '';
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function isDateOnOrAfterToday(dateStr: string): boolean {
  if (!dateStr) return false;
  return dateStr >= getTodayInputDate();
}

export function isDateAfter(laterDate: string, earlierDate: string): boolean {
  if (!laterDate || !earlierDate) return false;
  return laterDate > earlierDate;
}

export function isDateOnOrAfter(laterDate: string, earlierDate: string): boolean {
  if (!laterDate || !earlierDate) return false;
  return laterDate >= earlierDate;
}
