// First pass: a cheap keyword match, so the model is only asked about plausible events instead
// of every athletics game and club meeting on campus. Deliberately generous - moderateEvent.js
// makes the real decision.
const KEYWORDS = /research|symposium|seminar|colloquium|conference|workshop|info(rmation)? session|poster|expo\b|showcase|fellowship|\bSURF\b|internship|lecture series|laboratory|\blab\b|dissertation|grant writing|discovery park|distinguished lecture/i;

export function matchesKeywords(event) {
  return KEYWORDS.test(`${event.title} ${event.description}`);
}
