import { getCollection, type CollectionEntry } from 'astro:content';

// ---- The four regions of the map pull their content from these. ----

// Learning Orbit: every topic, in your chosen order.
export async function sortedTopics() {
  const topics = await getCollection('topics');
  return topics.sort(
    (a, b) => (a.data.order ?? 999) - (b.data.order ?? 999) || a.data.title.localeCompare(b.data.title),
  );
}

// Missions: active first, then planned, then retired.
export async function sortedMissions() {
  const order = { active: 0, planned: 1, retired: 2 } as const;
  const missions = await getCollection('missions');
  return missions.sort((a, b) => order[a.data.status] - order[b.data.status]);
}

export async function activeMission() {
  const missions = await getCollection('missions');
  return missions.find((m) => m.data.status === 'active');
}

// Exploration Zone: research, design ideas, and anything without a topic yet.
export function isExploration(n: CollectionEntry<'notes'>) {
  return n.data.type === 'research' || n.data.type === 'design' || !n.data.topic;
}
export async function explorationNotes() {
  return (await getCollection('notes')).filter(isExploration);
}

// Discoveries: wins, black boxes (lessons from things that broke) and decisions.
export type Discovery = {
  kind: 'win' | 'blackbox' | 'decision';
  title: string;
  href: string;
  date?: Date;
  summary?: string;
};
export async function discoveries(): Promise<Discovery[]> {
  const logs = (await getCollection('logs')).filter((l) => l.data.kind !== 'log');
  const decisions = (await getCollection('notes')).filter((n) => n.data.type === 'decision');
  const items: Discovery[] = [
    ...logs.map((l) => ({
      kind: l.data.kind as 'win' | 'blackbox',
      title: l.data.title,
      href: `log/${l.id}/`,
      date: l.data.date,
      summary: l.data.summary,
    })),
    ...decisions.map((n) => ({
      kind: 'decision' as const,
      title: n.data.title,
      href: `notes/${n.id}/`,
      date: n.data.date,
    })),
  ];
  return items.sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0));
}

// ---- Logs ----

export async function sortedLogs() {
  const logs = await getCollection('logs');
  return logs.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

// "Day N" counted from your very first log entry.
export async function dayNumber(log: CollectionEntry<'logs'>) {
  const logs = await getCollection('logs');
  const first = Math.min(...logs.map((l) => l.data.date.getTime()));
  return Math.round((log.data.date.getTime() - first) / 86_400_000);
}

// ---- Labels ----

export const statusLabel = {
  nebula: 'nebula · raw idea',
  protostar: 'protostar · being written',
  star: 'star · complete',
} as const;

export const topicStatusLabel = {
  mapped: 'mapped',
  forming: 'forming',
  planned: 'not explored yet',
} as const;

export const missionStatusLabel = {
  active: 'active',
  planned: 'planned',
  retired: 'retired',
} as const;

export const discoveryLabel = {
  win: 'win',
  blackbox: 'black box · lesson',
  decision: 'decision',
} as const;

export function formatDate(d: Date) {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}
