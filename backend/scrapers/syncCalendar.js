import { google } from 'googleapis';
import { fetchPurdueResearchOffice } from './purdueResearchOffice.js';
import { fetchPurdueEventsCalendar } from './purdueEventsCalendar.js';
import { matchesKeywords } from './filterEvents.js';
import { isRelevantEvent } from './moderateEvent.js';
import { getModerationClient } from '../lib/projectInput.js';
import { requireEnv } from '../lib/env.js';
import { CALENDAR_TIMEZONE, GOOGLE_CALENDAR_ID } from '../lib/constants.js';

// Pipeline: fetch -> keyword filter -> drop events already on the calendar -> model -> insert.

// Each source is independent: if one site changes its markup/API and breaks, it just logs
// a warning and contributes zero events instead of taking down the whole sync.
const SOURCES = [
  { name: 'Purdue Office of Research', fetch: fetchPurdueResearchOffice },
  { name: 'Purdue Events Calendar', fetch: fetchPurdueEventsCalendar },
];

async function collectEvents() {
  const results = await Promise.allSettled(SOURCES.map((source) => source.fetch()));

  const events = [];
  results.forEach((result, index) => {
    const source = SOURCES[index];
    if (result.status === 'fulfilled') {
      console.log(`[${source.name}] found ${result.value.length} upcoming events`);
      events.push(...result.value);
    } else {
      console.error(`[${source.name}] failed:`, result.reason?.message || result.reason);
    }
  });

  // Dedupe in case the same event is posted through more than one source.
  const seen = new Set();
  return events.filter((event) => {
    const key = titleKey(event.title, event.start);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

const titleKey = (title, start) => `${title.toLowerCase()}|${start.slice(0, 10)}`;

async function connectCalendar() {
  // The PEM is stored with literal "\n" so it survives being a single-line env value.
  const privateKey = requireEnv('GOOGLE_PRIVATE_KEY').replace(/\\n/g, '\n');

  const auth = new google.auth.JWT({
    email: requireEnv('GOOGLE_CLIENT_EMAIL'),
    key: privateKey,
    scopes: ['https://www.googleapis.com/auth/calendar.events']
  });
  await auth.authorize();

  return google.calendar({ version: 'v3', auth });
}

// Everything upcoming that's already on the calendar, identified by source link and by
// title + date. Events added by older versions only have the link inside their description.
async function loadExisting(calendar) {
  const links = new Set();
  const titles = new Set();
  let pageToken;

  do {
    const { data } = await calendar.events.list({
      calendarId: GOOGLE_CALENDAR_ID,
      timeMin: new Date().toISOString(),
      maxResults: 2500,
      singleEvents: true,
      pageToken,
    });
    for (const item of data.items) {
      const link = item.extendedProperties?.private?.sourceUrl
        ?? item.description?.match(/Link: (https?:\/\/[^\s<"]+)/)?.[1];
      if (link) links.add(link);
      const start = item.start?.dateTime ?? item.start?.date;
      if (item.summary && start) titles.add(titleKey(item.summary, start));
    }
    pageToken = data.nextPageToken;
  } while (pageToken);

  return (event) => links.has(event.sourceUrl) || titles.has(titleKey(event.title, event.start));
}

function toCalendarEvent(event) {
  const when = (value) => (event.allDay ? { date: value } : { dateTime: value, timeZone: CALENDAR_TIMEZONE });
  return {
    summary: event.title,
    description: event.description,
    start: when(event.start),
    end: when(event.end),
    extendedProperties: { private: { sourceUrl: event.sourceUrl } },
  };
}

// With dryRun nothing is written, and missing Google or model credentials only switch that
// step off, so the filtering can be checked without any keys.
export async function runScrape({ dryRun = false } = {}) {
  const scraped = await collectEvents();
  const candidates = scraped.filter(matchesKeywords);
  console.log(`${candidates.length} of ${scraped.length} events passed the keyword filter`);

  let calendar = null;
  let moderator = null;
  try {
    calendar = await connectCalendar();
  } catch (error) {
    if (!dryRun) throw error;
    console.log(`Not checking the calendar for duplicates: ${error.message}`);
  }
  try {
    moderator = getModerationClient();
  } catch (error) {
    if (!dryRun) throw error;
    console.log(`Not running AI moderation: ${error.message}`);
  }

  const isOnCalendar = calendar ? await loadExisting(calendar) : () => false;
  const fresh = candidates.filter((event) => !isOnCalendar(event));

  let added = 0;
  let rejected = 0;
  let failed = 0;

  for (const event of fresh) {
    if (moderator) {
      try {
        if (!(await isRelevantEvent(event, moderator))) {
          rejected++;
          if (dryRun) console.log(`DROP  ${event.start.slice(0, 16)}  ${event.title}`);
          continue;
        }
      } catch (error) {
        failed++;
        console.error(`Moderation failed, skipping "${event.title}":`, error.message);
        continue;
      }
    }

    if (dryRun) {
      console.log(`KEEP  ${event.start.slice(0, 16)}  ${event.title}`);
    } else {
      await calendar.events.insert({ calendarId: GOOGLE_CALENDAR_ID, resource: toCalendarEvent(event) });
      console.log(`Added: ${event.title}`);
    }
    added++;
  }

  return {
    message: `${dryRun ? 'Dry run' : 'Scrape'} complete: ${fresh.length} new candidates, `
      + `${added} ${dryRun ? 'would be added' : 'added'}, ${rejected} rejected, ${failed} skipped on errors.`,
    newEventsAdded: dryRun ? 0 : added
  };
}
