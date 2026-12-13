const relative = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 365 * 24 * 60 * 60 * 1000],
  ['month', 30 * 24 * 60 * 60 * 1000],
  ['day', 24 * 60 * 60 * 1000],
  ['hour', 60 * 60 * 1000],
  ['minute', 60 * 1000],
  ['second', 1000],
];

export function formatLaunchUtc(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const formatted = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
  return `${formatted} UTC`;
}

/** Hour bucket, matching the old `moment.utc(iso).startOf('hour').fromNow()`. */
export function formatFromNow(iso: string, now = Date.now()): string {
  const target = new Date(iso);
  if (Number.isNaN(target.getTime())) return '';
  target.setUTCMinutes(0, 0, 0);
  const diff = target.getTime() - now;
  const abs = Math.abs(diff);
  const hit = UNITS.find(([, size]) => abs >= size) ?? UNITS[UNITS.length - 1];
  return relative.format(Math.round(diff / hit[1]), hit[0]);
}
