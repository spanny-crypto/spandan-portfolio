const map = {
  verified: ['chip-verified', 'Verified'],
  documented: ['chip-documented', 'Documented'],
  progress: ['chip-progress', 'In progress'],
  aspiration: ['chip-aspiration', 'Aspiration'],
} as const;

export type StatusKind = keyof typeof map;

export function statusOf(raw: string): StatusKind {
  return raw === 'BUILDING' || raw === 'EXPERIMENT' ? 'progress' : 'documented';
}

export default function Status({ kind }: { kind: StatusKind }) {
  const [cls, text] = map[kind];
  return <span className={`chip ${cls}`}>{text}</span>;
}
