import SectionHead from './SectionHead';

/* These four sections render only when the founder has supplied real content. */

export function Insights({ items }: { items: any[] }) {
  if (!items.length) return null;
  return (
    <section id="insight" className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <SectionHead label="Founder insight" title="How I think." />
        <ul className="grid gap-10 md:grid-cols-2">
          {items.map((i) => (
            <li key={i.title}>
              <h3 className="display text-2xl font-semibold">{i.title}</h3>
              <p className="mt-2 text-ink-soft">{i.summary}</p>
              <p className="mt-2 text-sm text-muted">Based on: {i.basedOn}</p>
              {i.href && <a href={i.href} className="label inline-block min-h-[44px] py-3 text-ember">Read more →</a>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Leadership({ items }: { items: any[] }) {
  if (!items.length) return null;
  return (
    <section id="leadership" className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <SectionHead label="Leadership and collaboration" title="Working with other people." />
        <ul className="grid gap-10 md:grid-cols-2">
          {items.map((i) => (
            <li key={i.title}>
              <h3 className="display text-2xl font-semibold">{i.title}</h3>
              <p className="label mt-2 text-ember">{i.role}</p>
              <p className="mt-2 text-ink-soft">{i.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Writing({ items }: { items: any[] }) {
  if (!items.length) return null;
  return (
    <section id="writing" className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <SectionHead label="Research and writing" title="Things I've written." />
        <ul className="border-t-2 border-ink">
          {items.map((a) => (
            <li key={a.href} className="border-b border-line py-6">
              <a href={a.href} className="block no-underline">
                <p className="text-sm text-muted">{a.date} · {a.readingTime}</p>
                <h3 className="display mt-1 text-2xl font-semibold">{a.title}</h3>
                <p className="mt-1 text-ink-soft">{a.summary}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function BeyondWork({ items }: { items: any[] }) {
  if (!items.length) return null;
  return (
    <section id="beyond" className="border-t border-line py-16 md:py-20">
      <div className="wrap">
        <SectionHead label="Beyond work" title="Outside the code." />
        <ul className="grid gap-6 md:grid-cols-3">
          {items.map((i) => (
            <li key={i.title}>
              <h3 className="font-bold">{i.title}</h3>
              <p className="text-muted">{i.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
