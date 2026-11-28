export type Task = { text: string; done: boolean };
export type Phase = { name: string; tasks: Task[]; state: 'done' | 'current' | 'ahead' };

// Reads a mission's Markdown: every "## Heading" is a phase,
// every "- [ ]" or "- [x]" under it is a task.
export function parseMission(body = '') {
  const raw: { name: string; tasks: Task[] }[] = [];
  let current: { name: string; tasks: Task[] } | null = null;

  for (const line of body.split('\n')) {
    const heading = line.match(/^##\s+(.+)/);
    if (heading) {
      current = { name: heading[1].trim(), tasks: [] };
      raw.push(current);
      continue;
    }
    const task = line.match(/^\s*[-*]\s+\[( |x|X)\]\s+(.+)/);
    if (task) {
      if (!current) {
        current = { name: 'Tasks', tasks: [] };
        raw.push(current);
      }
      current.tasks.push({ text: task[2].trim(), done: task[1] !== ' ' });
    }
  }

  const withTasks = raw.filter((p) => p.tasks.length > 0);
  const firstOpen = withTasks.findIndex((p) => p.tasks.some((t) => !t.done));
  const phases: Phase[] = withTasks.map((p, i) => ({
    ...p,
    state: firstOpen === -1 || i < firstOpen ? 'done' : i === firstOpen ? 'current' : 'ahead',
  }));

  const total = phases.reduce((n, p) => n + p.tasks.length, 0);
  const done = phases.reduce((n, p) => n + p.tasks.filter((t) => t.done).length, 0);
  const currentPhase = phases.find((p) => p.state === 'current');
  const nextTask = currentPhase?.tasks.find((t) => !t.done);

  return {
    phases,
    total,
    done,
    pct: total ? Math.round((done / total) * 100) : 0,
    currentIndex: firstOpen,
    currentPhase,
    nextTask,
  };
}
