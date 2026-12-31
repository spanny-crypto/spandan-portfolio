import { portfolioData as d } from '@/data';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Evidence from '@/components/Evidence';
import Janus from '@/components/Janus';
import Work from '@/components/Work';
import Recognition from '@/components/Recognition';
import Engineering from '@/components/Engineering';
import { Insights, Leadership, Writing, BeyondWork } from '@/components/Optional';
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
        <Evidence achievements={d.achievements} />
        <Janus />
        <Work projects={d.projects} language={d.programmingLanguage} />
        <Recognition achievements={d.achievements} />
        <Engineering />
        <Insights items={d.insights} />
        <Leadership items={d.leadership} />
        <Statement />
        <Journey timeline={d.timeline} />
        <Writing items={d.writing} />
        <Learning learning={d.learning} />
        <Direction research={d.research} challenge={d.challenge} />
        <BeyondWork items={d.beyondWork} />
      </main>
      <Contact social={d.social} />
    </>
  );
}
