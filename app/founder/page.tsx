import type { Metadata } from 'next';
import Link from 'next/link';
import { portfolioData as d, siteConfig } from '@/data';
import Navigation from '@/components/Navigation';
import Contact from '@/components/Contact';
import { Stage } from '@/components/Status';

export const metadata: Metadata = {
  title: 'Founder profile - Spandan Parakh, Autono Labs',
  description:
    'Concise founder profile for investors and collaborators: Spandan Parakh, founder at Autono Labs, building Janus. Evidence, projects and contact.',
  alternates: { canonical: '/founder/' },
  openGraph: { url: `${siteConfig.url}/founder/`, title: 'Founder profile - Spandan Parakh' },
};

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-line py-8 md:grid-cols-[12rem_1fr] md:gap-10">
      <h2 className="label text-ember">{label}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function Founder() {
  const projects = d.projects.filter((p) => p.id !== 'janus');
  return (
    <>
      <div className="print:hidden"><Navigation /></div>
      <main id="main" className="pb-24 pt-28 print:pt-6 md:pt-36">
        <div className="wrap max-w-4xl">
          <p className="label text-ember">Founder profile</p>
          <h1 className="display mt-3 text-5xl font-semibold leading-[1.02] sm:text-6xl">{siteConfig.fullName}</h1>
          <p className="mt-3 text-xl text-muted">Founder at Autono Labs. Building Janus.</p>

          <div className="mt-10">
            <Row label="Introduction">
              <p className="text-lg text-ink-soft">{d.hero.description}</p>
            </Row>
            <Row label="Current venture">
              <p className="display text-2xl font-semibold">Janus · {d.janus.status}</p>
              <p className="mt-2 text-ink-soft">{d.janus.summary} {d.janus.problem}</p>
              <p className="mt-2"><Link href="/#janus" className="label text-ember">Scope, status and next steps →</Link></p>
            </Row>
            <Row label="Recognition">
              <ul className="space-y-2">
                {d.achievements.map((a) => (
                  <li key={a.title}><strong>{a.award}</strong> · {a.event}{a.year ? ` (${a.year})` : ''}</li>
                ))}
              </ul>
            </Row>
            <Row label="Projects">
              <ul className="divide-y divide-line">
                {projects.map((p) => (
                  <li key={p.id} className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                    <Link href={`/work/${p.id}/`} className="font-bold">{p.name}</Link>
                    <span className="text-muted">{p.tagline}</span>
                    <Stage stage={p.stage} />
                  </li>
                ))}
              </ul>
            </Row>
            <Row label="Technical background">
              <p className="text-ink-soft">
                Product engineering, local AI agents, local-first architecture, and product design, shown through the projects above.
                Languages in use: {d.learning[0].items[0][1]}.
              </p>
            </Row>
            <Row label="Milestones">
              <ul className="space-y-2">
                {d.timeline.filter((t) => t.type !== 'future').map((t, i) => (
                  <li key={i}><strong>{t.year}</strong> · {t.title}</li>
                ))}
              </ul>
            </Row>
            <Row label="Contact">
              <p><a href={`mailto:${siteConfig.email}`} className="font-bold">{siteConfig.email}</a></p>
              <p className="mt-4 print:hidden">
                <a href={siteConfig.profilePdf} download className="btn btn-solid">Download this profile (PDF)</a>
              </p>
            </Row>
          </div>
        </div>
      </main>
      <div className="print:hidden"><Contact social={d.social} /></div>
    </>
  );
}
