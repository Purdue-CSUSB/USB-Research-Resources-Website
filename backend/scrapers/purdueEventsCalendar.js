import axios from 'axios';
import { localNow, nextDay } from './eventUtils.js';

// Purdue's official campus-wide events calendar (events.purdue.edu) runs on Localist and has a
// public JSON API. It covers everything on campus; filterEvents.js narrows it down afterwards.
const EVENTS_CALENDAR_API = 'https://events.purdue.edu/api/2/events';

async function fetchAllPages() {
  const events = [];
  let page = 1;
  let totalPages = 1;

  do {
    const { data } = await axios.get(EVENTS_CALENDAR_API, { params: { days: 180, pp: 100, page } });
    events.push(...(data.events || []).map((wrapper) => wrapper.event));
    totalPages = data.page?.total ?? 1;
    page += 1;
  } while (page <= totalPages);

  return events;
}

function toEvent(event) {
  const instance = event.event_instances?.[0]?.event_instance;
  const allDay = instance?.all_day ?? !instance?.start;

  const when = allDay
    ? { start: event.first_date, end: nextDay(event.last_date || event.first_date) }
    // Localist times carry their own UTC offset, so they can be passed through untouched.
    : { start: instance.start, end: instance.end || new Date(Date.parse(instance.start) + 3600000).toISOString() };

  const sourceUrl = event.localist_url || event.url;
  return {
    title: event.title?.trim() || 'Untitled Event',
    ...when,
    allDay,
    sourceUrl,
    description: `${event.description_text || ''}${event.location_name ? `\n\nLocation: ${event.location_name}` : ''}\n\nLink: ${sourceUrl}`
  };
}

export async function fetchPurdueEventsCalendar() {
  const today = localNow().slice(0, 10);
  return (await fetchAllPages())
    .map(toEvent)
    .filter((event) => event.start && event.start.slice(0, 10) >= today);
}
