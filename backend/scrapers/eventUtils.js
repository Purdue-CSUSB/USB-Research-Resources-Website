import { CALENDAR_TIMEZONE } from '../lib/constants.js';

// Event times are handled as strings, never as Date objects. A Date is interpreted in the
// machine's own zone (UTC on a GitHub runner), which is what used to push evening events onto
// the next day.

// "Right now" as a wall-clock string in the calendar's zone: "2026-12-30T14:05:00".
export function localNow() {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: CALENDAR_TIMEZONE,
    dateStyle: 'short',
    timeStyle: 'medium'
  }).format(new Date()).replace(' ', 'T');
}

// "2026-12-31" -> "2027-01-01". Google treats an all-day event's end date as exclusive.
export function nextDay(date) {
  const day = new Date(`${date}T12:00:00Z`);
  day.setUTCDate(day.getUTCDate() + 1);
  return day.toISOString().slice(0, 10);
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

// WordPress returns titles and bodies with HTML tags and entities still in them.
export function plainText(html = '') {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&(amp|lt|gt|quot|apos|nbsp);/g, (_, name) => ENTITIES[name])
    .trim();
}
