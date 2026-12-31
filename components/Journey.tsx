import Reveal from './Reveal';
import SectionHead from './SectionHead';
import Status, { StatusKind } from './Status';

const kindOf = (t: string): StatusKind =>
  t === 'achievement' ? 'verified' : t === 'future' ? 'aspiration' : t === 'building' || t === 'experiment' ? 'progress' : 'documented';

export default function Journey({ timeline }: { timeline: any[] }) {
  return (
    <section id="journey" className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <SectionHead
          index="06"
          label="Journey"
          title="Nine years of building, in order."
          lead="From first experiments to the company I'm building now."
        />
        <ol className="relative border-l-2 border-ink pl-8 md:pl-12">
          {timeline.map((e, i) => (
            <li key={i} className="relative pb-12 last:pb-0">
              <span aria-hidden="true" className="absolute -left-[2.55rem] top-2 h-4 w-4 rounded-full border-2 border-ink bg-paper md:-left-[3.55rem]" />
              <Reveal>
                <p className="display text-4xl font-semibold text-ember">{e.year}</p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-bold">{e.title}</h3>
                  <Status kind={kindOf(e.type)} />
                </div>
                <p className="mt-2 max-w-2xl text-muted">{e.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
