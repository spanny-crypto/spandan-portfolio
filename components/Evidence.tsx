import Reveal from './Reveal';
import SectionHead from './SectionHead';
import Status, { StatusKind } from './Status';

type Row = { kind: StatusKind; year: string; title: string; detail: string; href?: string };

export default function Evidence({
  achievements,
  projects,
}: {
  achievements: any[];
  projects: any[];
}) {
  const rows: Row[] = [
    ...achievements.map((a) => ({
      kind: 'verified' as const,
      year: a.date,
      title: a.title,
      detail: a.description,
      href: a.proof || undefined,
    })),
    ...projects
      .filter((p) => p.id !== 'janus' && (p.links?.website || p.links?.github))
      .slice(0, 4)
      .map((p) => ({
        kind: 'documented' as const,
        year: '',
        title: p.name,
        detail: p.tagline,
        href: p.links.website || p.links.github,
      })),
  ];

  return (
    <section id="evidence" className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <SectionHead
          index="01"
          label="Evidence at a glance"
          title="The record, sorted by how much is proven."
          lead="Four kinds of claims appear on this site. They are never blended: what is verified, what is documented, what is still in progress, and what is only an aspiration."
        />

        <Reveal>
          <ul className="mb-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted" aria-label="Legend">
            <li className="flex items-center gap-2"><Status kind="verified" /> Result confirmed</li>
            <li className="flex items-center gap-2"><Status kind="documented" /> Repo, demo or record exists</li>
            <li className="flex items-center gap-2"><Status kind="progress" /> Being built now</li>
            <li className="flex items-center gap-2"><Status kind="aspiration" /> A goal, not a fact</li>
          </ul>
        </Reveal>

        <ul className="divide-y divide-line border-y border-line">
          {rows.map((r) => (
            <li key={r.kind + r.title}>
              <Reveal className="grid gap-3 py-6 md:grid-cols-[11rem_1fr_auto] md:items-baseline md:gap-8">
                <div className="flex items-center gap-3">
                  <Status kind={r.kind} />
                  {r.year && <span className="text-sm text-muted">{r.year}</span>}
                </div>
                <div>
                  <h3 className="display text-2xl font-semibold">{r.title}</h3>
                  <p className="mt-1 text-muted">{r.detail}</p>
                </div>
                {r.href ? (
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label min-h-[44px] self-center text-ember"
                  >
                    View proof →<span className="sr-only"> for {r.title} (opens in a new tab)</span>
                  </a>
                ) : (
                  <span />
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
