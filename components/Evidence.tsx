import Reveal from './Reveal';

type Item = { big: string; small: string; href: string };

export default function Evidence({ achievements }: { achievements: any[] }) {
  const items: Item[] = [
    ...achievements
      .filter((a) => a.award === 'Winner' || a.award === 'First Prize')
      .map((a) => ({ big: a.award, small: a.event, href: '#recognition' })),
    { big: 'Building', small: 'Janus, at Autono Labs', href: '#janus' },
  ];

  return (
    <section id="evidence" aria-labelledby="evidence-h" className="border-y border-line">
      <h2 id="evidence-h" className="sr-only">Evidence at a glance</h2>
      <Reveal>
        <ul className="wrap grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {items.map((i) => (
            <li key={i.small} className="sm:p-6 sm:first:pl-0 lg:py-8">
              <a href={i.href} className="group block min-h-[44px] py-5 no-underline sm:py-0">
                <span className="display block text-4xl font-semibold group-hover:text-ember">{i.big}</span>
                <span className="mt-2 block text-sm text-muted">{i.small}</span>
                <span className="label mt-3 block text-ember">See the record →</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
