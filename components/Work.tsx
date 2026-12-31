import Link from 'next/link';
import Reveal from './Reveal';
import SectionHead from './SectionHead';
import { Stage } from './Status';

export default function Work({ projects, language }: { projects: any[]; language: any }) {
  const list = projects.filter((p) => p.id !== 'janus');
  const order = ['kumbhos', 'falcon-os', 'haven'];
  const featured = list.filter((p) => p.featured).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  const rest = list.filter((p) => !p.featured);

  return (
    <section id="work" className="py-20 md:py-28">
      <div className="wrap">
        <SectionHead
          index="03"
          label="Selected projects"
          title="Three that matter most, then the rest."
          lead="Each project has a short case study. Stages are stated plainly: shipped, live, in development, prototype or experiment."
        />

        <div className="space-y-20 md:space-y-28">
          {featured.map((p, i) => (
            <Reveal key={p.id}>
              <article className={`grid gap-8 md:grid-cols-12 md:gap-12 ${i % 2 ? 'md:[&>div:first-child]:order-2' : ''}`}>
                <div className={`md:col-span-5 ${i % 2 ? 'md:col-start-8' : ''}`}>
                  <p className="display text-7xl font-semibold text-ember/90" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                </div>
                <div className="md:col-span-7">
                  <div className="mb-3 flex items-center gap-3"><Stage stage={p.stage} /></div>
                  <h3 className="display text-4xl font-semibold sm:text-5xl">{p.name}</h3>
                  <p className="mt-1 text-muted">{p.tagline}</p>
                  <p className="mt-5 max-w-xl text-lg text-ink-soft">{p.description}</p>
                  <Link href={`/work/${p.id}/`} className="label mt-6 inline-flex min-h-[44px] items-center border-b-2 border-ember pb-1 text-ember no-underline">
                    Read the case study →
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <h3 className="label mb-4 mt-24 text-muted">More work</h3>
        <ul className="border-t-2 border-ink">
          {rest.map((p) => (
            <li key={p.id} className="border-b border-line">
              <Link
                href={`/work/${p.id}/`}
                className="grid min-h-[56px] grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-5 no-underline hover:bg-paper-deep md:grid-cols-[14rem_1fr_9rem_auto]"
              >
                <span className="display text-2xl font-semibold">{p.name}</span>
                <span className="col-span-2 order-last text-muted md:order-none md:col-span-1">{p.tagline}</span>
                <span className="justify-self-end"><Stage stage={p.stage} /></span>
                <span aria-hidden="true" className="hidden text-ember md:block">→</span>
              </Link>
            </li>
          ))}
        </ul>

        <Reveal className="mt-16 grid gap-8 border-2 border-ink p-8 md:grid-cols-[1fr_1.4fr] md:p-12">
          <div>
            <p className="label mb-3 text-ember">Language design</p>
            <h3 className="display text-5xl font-semibold">{language.name}</h3>
            <div className="mt-4"><Stage stage={language.stage} /></div>
          </div>
          <div>
            <p className="display text-2xl font-semibold">{language.subtitle}.</p>
            <p className="mt-4 text-ink-soft">{language.description}</p>
            <a href={language.links.github} target="_blank" rel="noopener noreferrer" className="label mt-6 inline-block min-h-[44px] py-3 text-ember">
              Source →<span className="sr-only"> for Arkh (new tab)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
