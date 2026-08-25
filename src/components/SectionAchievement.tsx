'use client';

import { SlotImage } from '@/components/SlotImage';

export function SectionAchievement() {
  return (
    <section className="section-achievement" id="achievement">
      <div className="section-achievement__inner">
        <div className="section-achievement__hero reveal reveal--scale">
          <SlotImage src="/images/achievement/chess.png" alt="Chess championship" aspect="landscape" tone="warm-deep" />
        </div>
        <div className="section-achievement__content">
          <div className="section-achievement__text">
            <span className="section-achievement__label reveal">
              
            </span>
            <h2 className="section-achievement__heading reveal reveal--delay-1">
              He sat across the board.<br />
              He thought it through.<br />
              And he won. More than once.
            </h2>
            <p className="section-achievement__copy reveal reveal--delay-2">
              Chess has always been part of who Baba is. It's a game
              of patience, of thinking three moves ahead, of staying
              calm when the board gets complicated. And that's exactly
              how he plays it — on the board and off it. Becoming a
              state champion wasn't a single moment of glory. It was
              years of studying, learning from losses, and quietly
              proving himself over and over again.
            </p>
          </div>
          <div className="section-achievement__aside reveal reveal--delay-3">
            <p>
              Most people only know him as our father.
              But there's this other side of him — someone who competed
              at a level most people never reach. And honestly?
              We're really proud of that.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
