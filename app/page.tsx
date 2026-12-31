import { portfolioData as d } from '@/data';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Evidence from '@/components/Evidence';
import Janus from '@/components/Janus';
import Work from '@/components/Work';
import Statement from '@/components/Statement';
import Journey from '@/components/Journey';
import Learning from '@/components/Learning';
import Direction from '@/components/Direction';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main">
        <Hero data={d.hero} now={d.now} />
        <Evidence achievements={d.achievements} projects={d.projects} />
        <Janus />
        <Work projects={d.projects} language={d.programmingLanguage} />
        <Statement />
        <Journey timeline={d.timeline} />
        <Learning learning={d.learning} />
        <Direction research={d.research} challenge={d.challenge} />
      </main>
      <Contact social={d.social} />
    </>
  );
}
