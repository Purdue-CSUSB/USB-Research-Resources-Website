import { readFileSync } from 'node:fs';
import { getModerationClient } from '../lib/projectInput.js';

// Second pass: the model decides whether an undergrad could attend or benefit from the event.

const prompt = readFileSync(new URL('../prompts/eventModeration.md', import.meta.url), 'utf8');

// Returns true to keep the event. Only an explicit 1 keeps it; a model error throws, and the
// caller skips the event so it is judged again on the next run.
export async function isRelevantEvent(event, { client, model } = getModerationClient()) {
  const response = await client.chat.completions.create(
    {
      model,
      messages: [
        { role: 'system', content: prompt },
        {
          role: 'user',
          content: `<event>\nTitle: ${event.title}\nDetails: ${event.description.slice(0, 1500)}\n</event>`
        }
      ],
      max_tokens: 5,
      temperature: 0.0
    },
    // The free tier rate limits quickly; the SDK waits and retries on a 429.
    { maxRetries: 5 }
  );

  return response.choices?.[0]?.message?.content?.match(/[01]/)?.[0] === '1';
}
