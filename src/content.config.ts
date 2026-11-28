import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Topics: the cards inside the Learning Orbit. Add a file, get a card.
const topics = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/topics' }),
  schema: z.object({
    title: z.string(),
    // a few words shown on the card, e.g. "Shell, filesystem, permissions"
    focus: z.string().optional(),
    // mapped = solid card, forming = in progress, planned = dashed "not explored yet" card
    status: z.enum(['mapped', 'forming', 'planned']).default('forming'),
    // lower numbers come first; topics without one are sorted by title
    order: z.number().optional(),
  }),
});

// Missions: a goal with phases (## headings) and tasks (- [ ] checkboxes).
const missions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/missions' }),
  schema: z.object({
    title: z.string(),
    status: z.enum(['active', 'planned', 'retired']),
    objective: z.string(),
    launched: z.coerce.date().optional(),
    topics: z.array(reference('topics')).default([]),
  }),
});

// Captain's log: one file per working day.
const logs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/logs' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    mission: reference('missions').optional(),
    // blackbox = something broke (symptom, cause, fix), win = something finally worked.
    // Both also appear in Discoveries.
    kind: z.enum(['log', 'blackbox', 'win']).default('log'),
    summary: z.string().optional(),
  }),
});

// Notes. research/design notes and notes without a topic live in the Exploration Zone.
// decision notes (ADRs) also appear in Discoveries.
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    topic: reference('topics').optional(),
    mission: reference('missions').optional(),
    type: z.enum(['note', 'research', 'decision', 'design']).default('note'),
    // nebula = raw idea, protostar = being written, star = complete
    status: z.enum(['nebula', 'protostar', 'star']).default('nebula'),
    date: z.coerce.date().optional(),
  }),
});

export const collections = { topics, missions, logs, notes };
