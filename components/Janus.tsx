import { portfolioData as d } from '@/data';
import Reveal from './Reveal';

function Flow({ steps, label }: { steps: string[]; label: string }) {
  return (
    <ol aria-label={label} className="flex flex-wrap items-center gap-y-3">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center">
          <span className="border border-paper/40 px-3 py-2 text-sm font-semibold">{s}</span>
          {i < steps.length - 1 && <span aria-hidden="true" className="px-2 text-ember">→</span>}
        </li>
      ))}
    </ol>
  );
}

export default function Janus() {
  const j = d.janus;
  return (
    <section id="janus" aria-labelledby="janus-h" className="bg-ink py-24 text-paper md:py-32">
      <div className="wrap">
        <p className="label mb-6 text-paper/70"><span aria-hidden="true">02 — </span>Flagship venture</p>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="janus-h" className="display text-[22vw] font-semibold leading-[0.85] sm:text-[14vw] lg:text-[11rem]">
            Janus
          </h2>
          <span className="chip mb-3 border-amber bg-amber/20 text-[#F2C46D]">{j.status}</span>
        </div>

        <div className="mt-12 grid gap-12 border-t border-paper/25 pt-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <Reveal>
            <p className="display text-3xl font-semibold leading-tight sm:text-4xl">{j.summary}</p>
            <p className="mt-6 text-lg text-paper/80">{j.role}</p>
          </Reveal>
          <Reveal className="space-y-8">
            <div>
              <h3 className="label mb-2 text-paper/60">The problem</h3>
              <p>{j.problem}</p>
            </div>
            <div>
              <h3 className="label mb-2 text-paper/60">The vision</h3>
              <p>{j.vision}</p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <h3 className="label mb-4 text-paper/60">Intended scope · idea to business</h3>
          <Flow steps={j.flow} label="Janus scope from idea to operations" />
          <dl className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {j.scope.map(([t, desc]) => (
              <div key={t}>
                <dt className="font-bold">{t}</dt>
                <dd className="text-sm text-paper/75">{desc}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="mt-16">
          <h3 className="label mb-4 text-paper/60">Architecture overview · how an action is carried out</h3>
          <Flow steps={j.taskFlow} label="How Janus carries out a task" />
          <p className="mt-4 max-w-2xl text-sm text-paper/75">
            Every real-world action passes a policy and approval check, is carried out through an external
            provider, and is recorded with evidence. Success is reported only when the provider confirms it.
          </p>
        </Reveal>

        <Reveal className="mt-16 grid gap-10 border-t border-paper/25 pt-12 lg:grid-cols-3">
          <div>
            <h3 className="label mb-4 text-[#8FD3A8]">Implemented</h3>
            <ul className="space-y-3 text-sm">
              {j.implemented.map((t) => <li key={t} className="flex gap-2"><span aria-hidden="true">✓</span>{t}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="label mb-4 text-[#F2C46D]">Built, needs external setup</h3>
            <ul className="space-y-3 text-sm">
              {j.partial.map((t) => <li key={t} className="flex gap-2"><span aria-hidden="true">◐</span>{t}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="label mb-4 text-paper/60">Intended, not built yet</h3>
            <ul className="space-y-3 text-sm text-paper/85">
              {j.next.map((t) => <li key={t} className="flex gap-2"><span aria-hidden="true">○</span>{t}</li>)}
            </ul>
            <p className="mt-4 text-xs text-paper/60">No dates are promised.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
