import Reveal from './Reveal';
import Status from './Status';

export default function Janus() {
  return (
    <section id="janus" className="bg-ink py-24 text-paper md:py-36">
      <div className="wrap">
        <Reveal>
          <p className="label mb-8 flex flex-wrap items-center gap-3 text-paper/70">
            <span aria-hidden="true">02 — </span>Flagship venture
          </p>
          <h2 className="display text-[22vw] font-semibold leading-[0.85] sm:text-[16vw] lg:text-[12.5rem]">
            Janus
          </h2>
          <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-paper/25 pt-8">
            <span className="chip border-amber bg-amber/20 text-[#F2C46D]">In progress</span>
            <p className="text-xl">
              Spandan Parakh is currently working on Janus, at Autono Labs.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
