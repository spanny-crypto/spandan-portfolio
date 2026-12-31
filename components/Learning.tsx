import Reveal from './Reveal';
import SectionHead from './SectionHead';

type Corner = { id: string; title: string; thesis: string; items: string[][] };

// Each card owns one outer corner of the grid, so the four "corners" are literal.
const bracket = [
  'md:rounded-tl-[2.5rem] md:border-l-[6px] md:border-t-[6px]',
  'md:rounded-tr-[2.5rem] md:border-r-[6px] md:border-t-[6px]',
  'md:rounded-bl-[2.5rem] md:border-b-[6px] md:border-l-[6px]',
  'md:rounded-br-[2.5rem] md:border-b-[6px] md:border-r-[6px]',
];

export default function Learning({ learning }: { learning: Corner[] }) {
  return (
    <section id="learning" className="py-20 md:py-28">
      <div className="wrap">
        <SectionHead
          index="05"
          label="What I'm learning"
          title="Four corners. One builder."
          lead="A company is held up by four skills. If one corner is weak, the whole thing tilts."
        />

        <div className="grid gap-px md:grid-cols-2 md:gap-0">
          {learning.map((c, i) => (
            <Reveal key={c.id} delay={i * 80}>
              <article
                className={`group h-full border-2 border-line bg-paper p-8 transition-colors hover:bg-ink hover:text-paper focus-within:bg-ink focus-within:text-paper md:border-ink md:p-12 ${bracket[i]}`}
              >
                <p className="display text-6xl font-semibold text-ember" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="display mt-2 text-4xl font-bold">{c.title}</h3>
                <p className="mt-3 text-lg font-bold">{c.thesis}</p>
                <ul className="mt-6 space-y-2.5">
                  {c.items.map(([lead, rest]) => (
                    <li key={lead}>
                      <strong className="font-extrabold">{lead}.</strong>{' '}
                      <span className="text-muted group-hover:text-paper/80 group-focus-within:text-paper/80">{rest}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
