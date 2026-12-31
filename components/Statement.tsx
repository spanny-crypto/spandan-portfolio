import Reveal from './Reveal';

export default function Statement() {
  return (
    <section aria-label="Statement" className="border-y-2 border-ink bg-ember py-24 text-paper md:py-32">
      <div className="wrap">
        <Reveal>
          <p className="display max-w-5xl text-4xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            They call it delusional until it ships.
          </p>
          <p className="mt-8 max-w-2xl text-lg text-paper/90">
            I have never waited to be qualified, funded or permitted. I pick a problem too big for one
            person, build the first working version, and let the product do the arguing.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
