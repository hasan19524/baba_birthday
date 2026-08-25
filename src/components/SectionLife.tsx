'use client';

import { SlotImage } from '@/components/SlotImage';

export function SectionLife() {
  return (
    <section className="section-life" id="life">
      <div className="section-life__inner">
        <span className="section-life__label reveal">The Life They Built</span>
        <div className="section-life__mosaic">
          <div className="section-life__mosaic-main reveal reveal--scale">
            <SlotImage src="/images/life/main.png" alt="Family" aspect="portrait" tone="warm-deep" />
          </div>
          <div className="section-life__mosaic-stack">
            <div className="section-life__mosaic-photo section-life__mosaic-photo--wide reveal reveal--delay-1 reveal--scale">
              <SlotImage src="/images/life/wide.png" alt="Family moment" aspect="landscape" tone="cool" />
            </div>
            <div className="section-life__mosaic-photo section-life__mosaic-photo--tall reveal reveal--delay-2 reveal--scale">
              <SlotImage src="/images/life/tall.png" alt="Family moment" aspect="landscape" tone="warm" />
            </div>
          </div>
        </div>
        <div className="section-life__text-row">
          <p className="section-life__copy reveal">
            Baba didn't just give us things. He gave us a home where
            we felt safe. Where we could ask for things without constantly
            thinking about what the family could or couldn't afford.
            We never had that feeling of "we don't have this." Instead
            there was just — "we're okay."
          </p>
          <p className="section-life__aside reveal reveal--delay-1">
            He carried problems we didn't even know existed.
            He made everything feel easier than it probably was.
          </p>
        </div>
      </div>
    </section>
  );
}
