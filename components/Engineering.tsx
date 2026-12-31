import Link from 'next/link';
import SectionHead from './SectionHead';

const areas: { title: string; text: string; projects: [string, string][] }[] = [
  {
    title: 'Product engineering',
    text: 'Shipped a native Android app and web products, end to end, from the first screen to the release.',
    projects: [['glance', 'Glance'], ['mimo', 'Mimo']],
  },
  {
    title: 'AI systems',
    text: 'Role-based AI agents that run locally, and on-device AI assistance that keeps sensitive material off the cloud.',
    projects: [['falcon-os', 'Falcon OS'], ['haven', 'Haven']],
  },
  {
    title: 'Software architecture',
    text: 'Local-first by default. Real-time monitoring where an event demands it.',
    projects: [['mimo', 'Mimo'], ['kumbhos', 'KumbhOS']],
  },
  {
    title: 'Product design',
    text: 'Interfaces shaped by who is using them: someone in distress, or a child.',
    projects: [['haven', 'Haven'], ['luma', 'Luma']],
  },
  {
    title: 'Business and product thinking',
    text: 'Turning scattered signals into a decision, then applying the same thinking to the whole path from idea to business.',
    projects: [['strategy-radar', 'Strategy Shift Radar']],
  },
];

export default function Engineering() {
  return (
    <section id="engineering" className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <SectionHead
          index="05"
          label="Engineering and technical depth"
          title="What I can build, and where to see it."
          lead="Each area points to real project work. The architecture of Janus is shown in its own section above."
        />
        <ul className="divide-y divide-line border-y border-line">
          {areas.map((a) => (
            <li key={a.title} className="grid gap-3 py-8 md:grid-cols-[16rem_1fr_14rem] md:gap-10">
              <h3 className="display text-2xl font-semibold">{a.title}</h3>
              <p className="text-ink-soft">{a.text}</p>
              <p className="flex flex-wrap gap-x-4 text-sm">
                {a.projects.map(([id, name]) => (
                  <Link key={id} href={`/work/${id}/`} className="label min-h-[44px] py-3 text-ember">{name} →</Link>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
