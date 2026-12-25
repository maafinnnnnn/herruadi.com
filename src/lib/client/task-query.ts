// Rule-based reader for the Sprint demo on /services. No model, no network:
// it matches known words, asks when a word has more than one meaning here, and
// reports what it could not use. Kept apart from the UI so it can be tested.

export type Key = 'team' | 'owner' | 'status' | 'late' | 'due' | 'text';
export interface Filter {
  key: Key;
  value: string;
}
export interface Task {
  title: string;
  owner: string;
  team: string;
  status: string;
  /** Day of January 2027. The demo has its own fixed calendar. */
  due: number;
}

/** Thursday 14 January 2027. Weeks run Monday to Sunday. */
export const TODAY = 14;

export const TASKS: Task[] = [
  { title: 'Check October supplier invoices', owner: 'Rina Putri', team: 'Bandung', status: 'In progress', due: 11 },
  { title: 'Replace printer at counter two', owner: 'Dimas Pratama', team: 'Bandung', status: 'Blocked', due: 12 },
  { title: 'Send stock count to finance', owner: 'Sari Wulandari', team: 'Bandung', status: 'To do', due: 13 },
  { title: 'Train two new cashiers', owner: 'Rina Putri', team: 'Bandung', status: 'To do', due: 15 },
  { title: 'Renew the outlet permit', owner: 'Dimas Pratama', team: 'Bandung', status: 'In progress', due: 7 },
  { title: 'Update the opening hours sign', owner: 'Sari Wulandari', team: 'Bandung', status: 'Done', due: 12 },
  { title: 'Approve refund requests', owner: 'Rina Hartono', team: 'Jakarta', status: 'To do', due: 14 },
  { title: 'Fix wrong tax on receipts', owner: 'Bayu Santoso', team: 'Jakarta', status: 'Blocked', due: 11 },
  { title: 'Plan the February rota', owner: 'Rina Hartono', team: 'Jakarta', status: 'In progress', due: 20 },
  { title: 'Order packaging for February', owner: 'Bayu Santoso', team: 'Jakarta', status: 'To do', due: 22 },
  { title: 'Reply to the landlord', owner: 'Maya Lestari', team: 'Surabaya', status: 'To do', due: 13 },
  { title: 'Count the cold storage', owner: 'Maya Lestari', team: 'Surabaya', status: 'Done', due: 8 },
  { title: 'Collect missing invoices', owner: 'Agus Setiawan', team: 'Surabaya', status: 'In progress', due: 16 },
  { title: 'Move old menus to the archive', owner: 'Agus Setiawan', team: 'Surabaya', status: 'To do', due: 19 },
];

const uniq = (list: string[]) => [...new Set(list)];

/** What each chip can be changed to. */
export const OPTIONS: Partial<Record<Key, string[]>> = {
  team: uniq(TASKS.map((t) => t.team)),
  owner: uniq(TASKS.map((t) => t.owner)),
  status: ['To do', 'In progress', 'Blocked', 'Done', 'Not done'],
  due: ['Today', 'Tomorrow', 'This week', 'Next week', 'Last week'],
};
export const KEY_LABELS: Record<Key, string> = {
  team: 'Team',
  owner: 'Owner',
  status: 'Status',
  late: 'Due',
  due: 'Due',
  text: 'Title has',
};

const RANGES: Record<string, [number, number]> = {
  Today: [14, 14],
  Tomorrow: [15, 15],
  'This week': [11, 17],
  'Next week': [18, 24],
  'Last week': [4, 10],
};

function matches(task: Task, f: Filter): boolean {
  if (f.key === 'late') return task.due < TODAY && task.status !== 'Done';
  if (f.key === 'due') return task.due >= RANGES[f.value][0] && task.due <= RANGES[f.value][1];
  if (f.key === 'text') return task.title.toLowerCase().includes(f.value);
  if (f.key === 'status' && f.value === 'Not done') return task.status !== 'Done';
  return task[f.key] === f.value;
}

/** Same kind of filter: any of them. Different kinds: all of them. */
export function apply(filters: Filter[]): Task[] {
  const keys = uniq(filters.map((f) => f.key)) as Key[];
  return TASKS.filter((t) => keys.every((k) => filters.some((f) => f.key === k && matches(t, f)))).sort(
    (a, b) => a.due - b.due
  );
}

export interface Question {
  text: string;
  answers: { label: string; filter: Filter }[];
}
export interface Reading {
  filters: Filter[];
  question?: Question;
  /** Words it saw and could not use. */
  unread: string[];
  /** Set when the request tries to leave something out. */
  excludes?: boolean;
}

const PHRASES: [RegExp, Filter][] = [
  [/(\bnot|n't) (done|finished|completed?|closed)\b|\b(unfinished|incomplete|open)\b/g, { key: 'status', value: 'Not done' }],
  [/\b(over ?due|late|past due|behind( schedule)?)\b/g, { key: 'late', value: 'Overdue' }],
  [/\bin progress\b|\b(ongoing|started|working on)\b/g, { key: 'status', value: 'In progress' }],
  [/\bto[ -]do\b|\btodo\b|\bnot started\b/g, { key: 'status', value: 'To do' }],
  [/\b(blocked|stuck|on hold)\b/g, { key: 'status', value: 'Blocked' }],
  [/\b(done|finished|completed?|closed)\b/g, { key: 'status', value: 'Done' }],
  [/\bthis week\b/g, { key: 'due', value: 'This week' }],
  [/\bnext week\b/g, { key: 'due', value: 'Next week' }],
  [/\blast week\b/g, { key: 'due', value: 'Last week' }],
  [/\btoday\b/g, { key: 'due', value: 'Today' }],
  [/\btomorrow\b/g, { key: 'due', value: 'Tomorrow' }],
];

const STOP = new Set(
  `a about all and any anything are assigned at be belong belonging by can do does due everything find for from get
  give had has have i in is it items its job jobs left list me of on only or our owned please s show still task tasks
  team teams that the their them there these they thing things this those to up us want was we what whats when which
  who whose will with work working you your`.split(/\s+/)
);

/** One wrong, missing or extra letter, for words long enough to be sure. */
function close(a: string, b: string): boolean {
  if (a === b) return true;
  if (a.length < 5 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const rest = (x: string, n: number) => x.slice(i + n);
  return (
    rest(a, 1) === rest(b, 1) ||
    rest(a, 1) === rest(b, 0) ||
    rest(a, 0) === rest(b, 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && rest(a, 2) === rest(b, 2))
  );
}

export function read(input: string): Reading {
  let text = ` ${input.toLowerCase().replace(/[’']s\b/g, '').replace(/[’]/g, "'").replace(/[^a-z0-9' -]/g, ' ')} `;
  const out: Reading = { filters: [], unread: [] };
  const add = (f: Filter) => {
    if (!out.filters.some((x) => x.key === f.key && x.value === f.value)) out.filters.push({ ...f });
  };

  // "What is Rina working on" asks about everything on her list.
  text = text.replace(/\bwhat(s| is| are)? (.*?)\bworking on\b/g, ' $2 ');
  for (const [re, filter] of PHRASES) {
    text = text.replace(re, () => {
      add(filter);
      return ' ';
    });
  }
  // Full names first, so "Rina Putri" is never a question.
  for (const owner of OPTIONS.owner!) {
    if (text.includes(owner.toLowerCase())) {
      add({ key: 'owner', value: owner });
      text = text.replaceAll(owner.toLowerCase(), ' ');
    }
  }

  // A negation that is still here is one this reader can't act on.
  text = text.replace(/\b[a-z]+n't\b/g, () => {
    out.excludes = true;
    return ' ';
  });
  let shared: string[] = [];

  for (const word of text.split(/[\s'-]+/).filter(Boolean)) {
    if (/^(except|excluding|without|not|no|but)$/.test(word)) {
      out.excludes = true;
      continue;
    }
    if (STOP.has(word)) continue;

    const team = OPTIONS.team!.find((t) => close(word, t.toLowerCase()));
    if (team) {
      add({ key: 'team', value: team });
      continue;
    }
    const owners = OPTIONS.owner!.filter((o) => o.toLowerCase().split(' ').some((part) => close(word, part)));
    if (owners.length === 1) {
      add({ key: 'owner', value: owners[0] });
      continue;
    }
    if (owners.length > 1) {
      shared = owners;
      continue;
    }
    if (/^(urgent|important|priority|critical|asap)$/.test(word)) {
      out.question ??= {
        text: `This list has no priority field, so "${word}" could mean two things. Which one?`,
        answers: [
          { label: 'Overdue', filter: { key: 'late', value: 'Overdue' } },
          { label: 'Blocked', filter: { key: 'status', value: 'Blocked' } },
        ],
      };
      continue;
    }
    if (/^(soon|upcoming)$/.test(word)) {
      out.question ??= {
        text: `How soon is "${word}"?`,
        answers: ['Today', 'This week', 'Next week'].map((v) => ({ label: v, filter: { key: 'due', value: v } })),
      };
      continue;
    }
    if (/^(my|mine)$/.test(word)) {
      out.question ??= {
        text: "I don't know who you are in this list. Whose tasks?",
        answers: OPTIONS.owner!.slice(0, 4).map((o) => ({ label: o, filter: { key: 'owner', value: o } })),
      };
      continue;
    }
    const stem = word.replace(/s$/, '');
    if (stem.length > 3 && TASKS.some((t) => t.title.toLowerCase().includes(stem))) add({ key: 'text', value: stem });
    else out.unread.push(word);
  }
  // A first name shared by two people: the team may already settle it.
  if (shared.length) {
    const teamOf = (o: string) => TASKS.find((t) => t.owner === o)!.team;
    const teams = out.filters.filter((f) => f.key === 'team').map((f) => f.value);
    const left = shared.filter((o) => teams.includes(teamOf(o)));
    if (left.length === 1) add({ key: 'owner', value: left[0] });
    else {
      out.question = {
        text: `Two people here are called ${shared[0].split(' ')[0]}. Which one?`,
        answers: shared.map((o) => ({ label: `${o}, ${teamOf(o)}`, filter: { key: 'owner', value: o } })),
      };
    }
  }
  return out;
}

/** For an empty result: which single filter, once removed, brings tasks back. */
export function loosen(filters: Filter[]): { drop: number; count: number } | undefined {
  return filters
    .map((_, drop) => ({ drop, count: apply(filters.filter((__, i) => i !== drop)).length }))
    .filter((x) => x.count > 0)
    .sort((a, b) => a.count - b.count)[0];
}
