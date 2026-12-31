'use client';

import { useState } from 'react';
import { siteConfig } from '@/data';
import Status from './Status';

interface HeroProps {
  data: { kicker: string; headline: string; description: string; cta1: string; cta2: string };
  now: { text: string };
}

export default function Hero({ data, now }: HeroProps) {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section id="top" className="pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-x-32 xl:gap-x-40">
        <div className="hero-in">
          <p className="label mb-6 text-ember">{data.kicker}</p>
          <h1 className="display text-[2.6rem] font-semibold leading-[1.02] sm:text-6xl lg:text-[4.6rem]">
            {data.headline}
          </h1>
          <p className="mt-8 max-w-xl text-lg text-ink-soft">{data.description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Status kind="progress" />
            <span className="font-semibold">{now.text}</span>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#work" className="btn btn-solid">
              {data.cta1}
            </a>
            <a href="#journey" className="btn btn-line">
              {data.cta2}
            </a>
          </div>
        </div>

        <figure className="mx-auto w-full max-w-[26rem] lg:max-w-none">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-ink shadow-[14px_14px_0_0_rgb(var(--ink))] sm:rounded-[2.5rem]">
            {photoFailed ? (
              <div className="flex h-full w-full items-center justify-center text-8xl font-semibold text-paper display">
                S
              </div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={siteConfig.photo}
                alt="Portrait of Spandan Parakh in a dark blazer, white shirt and tie"
                width={800}
                height={1000}
                fetchPriority="high"
                className="h-full w-full object-cover object-top"
                onError={() => setPhotoFailed(true)}
              />
            )}
          </div>
          <figcaption className="label mt-6 text-muted">Spandan Parakh · Founder, Autono Labs</figcaption>
        </figure>
      </div>
    </section>
  );
}
