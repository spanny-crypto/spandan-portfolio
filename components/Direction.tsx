import Reveal from './Reveal';
import SectionHead from './SectionHead';
import Status from './Status';

export default function Direction({ research, challenge }: { research: any[]; challenge: any }) {
  return (
    <section id="direction" className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <SectionHead
          index="06"
          label="Open questions"
          title="The questions I'm working on."
          lead="Each one comes with a hypothesis I'm trying to break."
        />

        <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {research.map((r) => (
            <li key={r.title}>
              <Reveal>
                <Status kind="progress" />
                <h3 className="display mt-3 text-2xl font-semibold">{r.title}</h3>
                <p className="mt-2 font-semibold">{r.question}</p>
                <p className="mt-2 text-muted"><span className="label text-ink">Hypothesis · </span>{r.hypothesis}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-20 rounded-[2rem] border-2 border-dashed border-muted p-8 md:p-12">
          <Status kind="aspiration" />
          <h3 className="display mt-4 text-3xl font-semibold sm:text-4xl">{challenge.goal}</h3>
          <p className="mt-4 max-w-2xl text-muted">
            A target I've set for myself — not a result. {challenge.timeline}.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {challenge.details.map((d: string) => (
              <li key={d} className="rounded-full border border-line px-4 py-1.5 text-sm">Target: {d}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
