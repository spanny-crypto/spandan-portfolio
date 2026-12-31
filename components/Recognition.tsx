import Reveal from './Reveal';
import SectionHead from './SectionHead';
import Status from './Status';

const fields: [string, string][] = [
  ['organizer', 'Organizer'],
  ['year', 'Year'],
  ['category', 'Category'],
  ['project', 'Project'],
  ['role', 'Founder contribution'],
];

export default function Recognition({ achievements }: { achievements: any[] }) {
  return (
    <section id="recognition" className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <SectionHead
          index="04"
          label="Recognition"
          title="Competitions entered, and how they ended."
          lead="Only results the founder has confirmed. Participation is labelled as participation."
        />
        <ul className="border-t-2 border-ink">
          {achievements.map((a) => (
            <li key={a.title} className="grid gap-4 border-b border-line py-8 md:grid-cols-[12rem_1fr] md:gap-10">
              <div>
                <p className="display text-3xl font-semibold">{a.award}</p>
                <div className="mt-2"><Status kind="verified" /></div>
              </div>
              <div>
                <h3 className="text-xl font-bold">{a.event}</h3>
                {a.description && <p className="mt-2 text-muted">{a.description}</p>}
                <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-1 text-sm">
                  {fields.filter(([k]) => a[k]).map(([k, label]) => (
                    <div key={k} className="flex gap-2"><dt className="text-muted">{label}</dt><dd className="font-semibold">{a[k]}</dd></div>
                  ))}
                </dl>
                {a.proof && (
                  <a href={a.proof} target="_blank" rel="noopener noreferrer" className="label mt-3 inline-block min-h-[44px] py-3 text-ember">
                    Certificate or evidence →<span className="sr-only"> for {a.event} (new tab)</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
