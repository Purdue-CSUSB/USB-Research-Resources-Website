import axios from 'axios';
import { localNow, plainText } from './eventUtils.js';

// Purdue's Office of Research site (research.purdue.edu) is WordPress and exposes events through
// a custom post type's REST API - far more stable than scraping HTML.
const RESEARCH_OFFICE_API = 'https://research.purdue.edu/wp-json/wp/v2/event?per_page=100&_fields=title,link,content,acf';

// The site gives local wall-clock times ("2026-10-19 13:00:00"), which Google accepts as they
// are when they're sent together with a time zone.
const toLocal = (value) => value.replace(' ', 'T');

// Used when a listing has no end time.
function oneHourLater(local) {
  return new Date(Date.parse(`${local}Z`) + 3600000).toISOString().slice(0, 19);
}

export async function fetchPurdueResearchOffice() {
  const { data } = await axios.get(RESEARCH_OFFICE_API);
  const now = localNow();

  return data
    .filter((item) => item?.acf?.date?.start_time)
    .map((item) => {
      const start = toLocal(item.acf.date.start_time);
      const end = item.acf.date.end_time ? toLocal(item.acf.date.end_time) : oneHourLater(start);
      const address = item.acf.address || '';

      return {
        title: plainText(item.title?.rendered) || 'Untitled Event',
        start,
        end,
        allDay: false,
        sourceUrl: item.link,
        description: `${plainText(item.content?.rendered)}${address ? `\n\nLocation: ${address}` : ''}\n\nLink: ${item.link}`
      };
    })
    .filter((event) => event.start > now);
}
