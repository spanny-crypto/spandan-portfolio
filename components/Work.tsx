import Reveal from './Reveal';
import SectionHead from './SectionHead';
import Status, { statusOf } from './Status';

export default function Work({ projects, language }: { projects: any[]; language: any }) {
  const list = projects.filter((p) => p.id !== 'janus');

  return (
    <section id="work" className="py-20 md:py-28">
      <div className="wrap">
        <SectionHead
          index="03"
          label="Selected work"
          title="Eight products and a programming language."
          lead="Open any row for what it does, how it's built and where to look at it."
        />

        <ol className="border-t-2 border-ink">
          {list.map((p, i) => (
            <li key={p.id} className="border-b border-line">
              <Reveal>
                <details className="group">
                  <summary className="grid cursor-pointer list-none grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-1 py-7 md:grid-cols-[4rem_1fr_16rem_auto] md:gap-x-8 [&::-webkit-details-marker]:hidden">
                    <span className="display text-xl text-muted">{String(i + 1).padStart(2, '0')}</span>
                    <span>
                      <span className="display block text-2xl font-semibold sm:text-3xl">{p.name}</span>
                      <span className="text-muted">{p.tagline}</span>
                    </span>
                    <span className="hidden md:block">
                      <Status kind={statusOf(p.status)} />
                    </span>
                    <span
                      aria-hidden="true"
                      className="display text-4xl font-semibold leading-none transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>

                  <div className="grid gap-8 pb-10 md:grid-cols-[4rem_1fr] md:gap-x-8">
                    <span className="hidden md:block" />
                    <div className="grid gap-8 md:grid-cols-2">
                      <div>
                        <div className="mb-4 md:hidden">
                          <Status kind={statusOf(p.status)} />
                        </div>
                        <p className="text-ink-soft">{p.fullDescription}</p>
                        <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                          {p.links?.website && (
                            <a href={p.links.website} target="_blank" rel="noopener noreferrer" className="label min-h-[44px] py-3 text-ember">
                              Website →<span className="sr-only"> for {p.name} (new tab)</span>
                            </a>
                          )}
                          {p.links?.github && (
                            <a href={p.links.github} target="_blank" rel="noopener noreferrer" className="label min-h-[44px] py-3 text-ember">
                              Source →<span className="sr-only"> for {p.name} (new tab)</span>
                            </a>
                          )}
                        </p>
                      </div>
                      <div>
                        <p className="label mb-3 text-muted">Capabilities</p>
                        <ul className="space-y-1.5 text-sm">
                          {p.features.map((f: string) => (
                            <li key={f} className="flex gap-2">
                              <span aria-hidden="true" className="text-ember">—</span>
                              {f}
                            </li>
                          ))}
                        </ul>
                        <p className="label mb-2 mt-6 text-muted">Built with</p>
                        <p className="text-sm font-semibold">{p.tech.join(' · ')}</p>
                      </div>
                    </div>
                  </div>
                </details>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-16 grid gap-8 rounded-[2rem] bg-paper-deep p-8 md:grid-cols-[1fr_1.4fr] md:p-12">
          <div>
            <p className="label mb-3 text-ember">Language design</p>
            <h3 className="display text-5xl font-semibold">{language.name}</h3>
            <div className="mt-4"><Status kind="progress" /></div>
          </div>
          <div>
            <p className="display text-2xl font-semibold">{language.subtitle}.</p>
            <p className="mt-4 text-ink-soft">{language.description}</p>
            <ul className="mt-6 grid gap-x-8 gap-y-1.5 text-sm sm:grid-cols-2">
              {language.features.map((f: string) => (
                <li key={f} className="flex gap-2"><span aria-hidden="true" className="text-ember">—</span>{f}</li>
              ))}
            </ul>
            <a href={language.links.github} target="_blank" rel="noopener noreferrer" className="label mt-6 inline-block min-h-[44px] py-3 text-ember">
              Source →<span className="sr-only"> for Arkh (new tab)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
