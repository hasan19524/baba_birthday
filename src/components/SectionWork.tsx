'use client';

import { SlotImage } from '@/components/SlotImage';

export function SectionWork() {
  return (
    <section className="section-work" id="work">
      <div className="section-work__inner">
        <div className="section-work__text">
          <span className="section-work__label reveal">Dedication</span>
          <h2 className="section-work__heading reveal reveal--delay-1">
            We saw what his work gave us.<br />
            We didn't always see what it cost him.
          </h2>
          <p className="section-work__copy reveal reveal--delay-2">
            He got up. He went to work. He came home. He did it again
            the next day. And the next. There were probably mornings
            he didn't feel like any of it, but he still did what
            needed to be done. We grew up enjoying the results — the
            roof, the food, the stability — without always understanding
            the weight behind all of it.
          </p>
          <p className="section-work__aside reveal reveal--delay-3">
            He never made it look hard. Maybe that was the point.
            Maybe that was the sacrifice — making everything feel
            easy for us, even when it wasn't.
          </p>
        </div>
        <div className="section-work__image reveal reveal--scale reveal--delay-1">
          <SlotImage src="/images/work/photo.png" alt="Baba at work" aspect="landscape" tone="dark" />
        </div>
      </div>
    </section>
  );
}
