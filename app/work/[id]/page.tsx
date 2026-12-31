import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { portfolioData as d, siteConfig } from '@/data';
import Navigation from '@/components/Navigation';
import Contact from '@/components/Contact';
import { Stage } from '@/components/Status';

export const dynamicParams = false;

const projects = () => d.projects.filter((p) => p.id !== 'janus');

export function generateStaticParams() {
  return projects().map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const p = projects().find((x) => x.id === params.id);
  if (!p) return {};
  return {
    title: `${p.name} - ${p.tagline} | Spandan Parakh`,
    description: p.description,
    alternates: { canonical: `/work/${p.id}/` },
    openGraph: { url: `${siteConfig.url}/work/${p.id}/`, title: `${p.name} - ${p.tagline}`, description: p.description },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-line py-8 md:grid-cols-[12rem_1fr] md:gap-10">
      <h2 className="label text-ember">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function CaseStudy({ params }: { params: { id: string } }) {
  const p: any = projects().find((x) => x.id === params.id);
  if (!p) notFound();
  const links: [string, string][] = [];
  if (p.links?.website) links.push(['Website', p.links.website]);
  if (p.links?.github) links.push(['Source code', p.links.github]);

  return (
    <>
      <Navigation />
      <main id="main" className="pb-24 pt-28 md:pt-36">
        <div className="wrap max-w-4xl">
          <Link href="/#work" className="label inline-flex min-h-[44px] items-center text-muted">← All projects</Link>
          <div className="mt-6"><Stage stage={p.stage} /></div>
          <h1 className="display mt-4 text-5xl font-semibold leading-[1.02] sm:text-7xl">{p.name}</h1>
          <p className="mt-3 text-xl text-muted">{p.tagline}</p>

          <div className="mt-12">
            <Block title="Summary"><p className="text-lg text-ink-soft">{p.fullDescription}</p></Block>
            <Block title="The problem"><p className="text-ink-soft">{p.description}</p></Block>
            {p.features.length > 0 && (
              <Block title="What it does">
                <ul className="space-y-2">
                  {p.features.map((f: string) => (
                    <li key={f} className="flex gap-3"><span aria-hidden="true" className="text-ember">—</span>{f}</li>
                  ))}
                </ul>
              </Block>
            )}
            {p.tech.length > 0 && <Block title="Built with"><p className="font-semibold">{p.tech.join(' · ')}</p></Block>}
            <Block title="Stage">
              <p><strong>{p.stage}.</strong> Stage is as reported by the founder.</p>
            </Block>
            {p.role && <Block title="Founder role"><p>{p.role}</p></Block>}
            {p.outcome && <Block title="Outcome"><p>{p.outcome}</p></Block>}
            {links.length > 0 && (
              <Block title="Evidence">
                <ul className="space-y-1">
                  {links.map(([label, href]) => (
                    <li key={href}>
                      <a href={href} target="_blank" rel="noopener noreferrer" className="label inline-block min-h-[44px] py-3 text-ember">
                        {label} →<span className="sr-only"> (new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </Block>
            )}
          </div>
        </div>
      </main>
      <Contact social={d.social} />
    </>
  );
}
