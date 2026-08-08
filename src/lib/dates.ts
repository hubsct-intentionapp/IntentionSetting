/** Date-only (YYYY-MM-DD) ISO representation, in UTC. Used as the stable key for a cycle. */
export function toISODate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function formatDisplayDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00.000Z`);
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatDisplayDateTime(isoDateTime: string): string {
  const date = new Date(isoDateTime);
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}
