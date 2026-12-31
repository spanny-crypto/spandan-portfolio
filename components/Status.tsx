const evidence = {
  verified: ['chip-verified', 'Verified'],
  documented: ['chip-documented', 'Documented'],
  progress: ['chip-progress', 'In progress'],
  aspiration: ['chip-aspiration', 'Aspiration'],
} as const;

export type StatusKind = keyof typeof evidence;

export function statusOf(raw: string): StatusKind {
  return raw === 'BUILDING' || raw === 'EXPERIMENT' ? 'progress' : 'documented';
}

export default function Status({ kind }: { kind: StatusKind }) {
  const [cls, text] = evidence[kind];
  return <span className={`chip ${cls}`}>{text}</span>;
}

// Project stage: Shipped, Live, Active development, Prototype, Experiment, Archived
const stageClass: Record<string, string> = {
  Live: 'border-verified bg-verified text-paper',
  Shipped: 'chip-documented',
  'Active development': 'chip-progress',
  Prototype: 'chip-aspiration',
  Experiment: 'chip-aspiration',
  Archived: 'border-line text-muted',
};

export function Stage({ stage }: { stage: string }) {
  return <span className={`chip ${stageClass[stage] ?? 'chip-documented'}`}>{stage}</span>;
}
