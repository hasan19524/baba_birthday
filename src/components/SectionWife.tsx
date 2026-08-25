'use client';

import { SlotImage } from '@/components/SlotImage';

export function SectionWife() {
  return (
    <section className="section-wife" id="wife">
      <div className="section-wife__inner">
        <span className="section-wife__label reveal">Partnership</span>
        <div className="section-wife__diptych">
          <div className="section-wife__photo section-wife__photo--him reveal reveal--scale">
            <SlotImage src="/images/partnership/him.png" alt="Baba" aspect="portrait" tone="warm" />
          </div>
          <div className="section-wife__photo section-wife__photo--her reveal reveal--delay-1 reveal--scale">
            <SlotImage src="/images/partnership/her.png" alt="Mom" aspect="portrait" tone="cool" />
          </div>
        </div>
        <p className="section-wife__copy reveal reveal--delay-2">
          They didn't build their life in some grand, cinematic way.
          It happened through ordinary mornings, through arguments
          about small things, through raising kids who never had to
          wonder if they were loved. Through years of showing up
          for each other — even on the days when it wasn't easy.
        </p>
        <p className="section-wife__aside reveal reveal--delay-3">
          A lot of a marriage happens in the moments nobody photographs.
          The quiet mornings. The shared responsibilities. The years
          of figuring it out together. That's what they built — and
          it's something none of us take for granted.
        </p>
      </div>
    </section>
  );
}
