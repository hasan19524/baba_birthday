'use client';

import { SlotImage } from '@/components/SlotImage';

export function SectionIntro() {
  return (
    <section className="section-intro" id="top">
      <div className="section-intro__inner">
        <div className="section-intro__portrait reveal reveal--scale">
          <SlotImage src="/images/intro/portrait.png" alt="Baba" aspect="portrait" tone="warm" />
        </div>
        <div className="section-intro__text">
          <span className="section-intro__label reveal">Introduction</span>
          <h2 className="section-intro__heading reveal reveal--delay-1">
            This is my father.
          </h2>
          <p className="section-intro__copy reveal reveal--delay-2">
            He carried the weight quietly so we never had to feel it.
            Every problem he faced, every disappointment he swallowed —
            he did it with a smile, a laugh, sometimes a silly joke
            that made no sense at all. He gave us a life where we never
            felt like we were missing something, even when he was
            the one going without. And if you ever asked him how he was
            doing, he'd say he was fine — because that's just who he is.
          </p>
        </div>
      </div>
    </section>
  );
}
