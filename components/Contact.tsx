import Reveal from './Reveal';

const EMAIL = 'founder@autonogroup.com';
const SUBJECT = 'Hello Spandan';

export default function Contact({ social }: { social: Record<string, string> }) {
  const enc = encodeURIComponent;
  const mailto = `mailto:${EMAIL}?subject=${enc(SUBJECT)}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(EMAIL)}&su=${enc(SUBJECT)}`;
  const outlook = `https://outlook.live.com/mail/0/deeplink/compose?to=${enc(EMAIL)}&subject=${enc(SUBJECT)}`;

  return (
    <footer id="contact" className="bg-ink py-24 text-paper md:py-32">
      <div className="wrap">
        <Reveal>
          <p className="label mb-6 text-paper/70"><span aria-hidden="true">07 — </span>Contact</p>
          <h2 className="display max-w-4xl text-5xl font-semibold leading-[1.02] sm:text-7xl">
            If it sounds worth building, write to me.
          </h2>
          <p className="mt-8 text-xl">
            <a href={mailto} className="break-all font-sans text-2xl font-bold underline decoration-ember decoration-4 sm:text-3xl">
              {EMAIL}
            </a>
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={mailto} className="btn bg-paper text-ink hover:bg-ember hover:text-paper">
              Send me an email
            </a>
            <a href={gmail} target="_blank" rel="noopener noreferrer" className="btn border-2 border-paper text-paper hover:bg-paper hover:text-ink">
              Open in Gmail<span className="sr-only"> (new tab)</span>
            </a>
            <a href={outlook} target="_blank" rel="noopener noreferrer" className="btn border-2 border-paper text-paper hover:bg-paper hover:text-ink">
              Open in Outlook<span className="sr-only"> (new tab)</span>
            </a>
          </div>
          <p className="mt-4 text-sm text-paper/70">
            "Send me an email" opens your default mail app. Gmail and Outlook open in your browser.
          </p>
        </Reveal>

        <div className="mt-20 flex flex-col gap-6 border-t border-paper/25 pt-8 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {Object.entries(social).map(([name, href]) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="label inline-block min-h-[44px] py-3 text-paper/80 hover:text-paper">
                  {name}<span className="sr-only"> (new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="text-sm text-paper/70">
            © {new Date().getFullYear()} Spandan Parakh · Founder at Autono Labs · Working on Janus
          </p>
        </div>
      </div>
    </footer>
  );
}
