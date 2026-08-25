'use client';

import { SlotImage } from '@/components/SlotImage';

export function SectionGallery() {
  return (
    <section className="section-gallery" id="memories">
      <div className="section-gallery__inner">
        <div className="section-gallery__header">
          <span className="section-gallery__label reveal">Memories</span>
          <p className="section-gallery__copy reveal reveal--delay-1">
            Some of these photos matter because something happened.
            Others matter because nothing happened at all — just a
            random afternoon, a dumb face, a moment nobody thought
            to save. And now those are the ones we want to keep
            the most.
          </p>
        </div>
        <div className="section-gallery__grid">
          <div className="section-gallery__item reveal reveal--scale">
            <SlotImage src="/images/gallery/1.png" alt="Memory" aspect="portrait" tone="warm" />
          </div>
          <div className="section-gallery__item reveal reveal--delay-1 reveal--scale">
            <SlotImage src="/images/gallery/2.png" alt="Memory" aspect="landscape" tone="cool" />
          </div>
          <div className="section-gallery__item reveal reveal--delay-2 reveal--scale">
            <SlotImage src="/images/gallery/3.png" alt="Memory" aspect="portrait" tone="warm-deep" />
          </div>
          <div className="section-gallery__item reveal reveal--scale">
            <SlotImage src="/images/gallery/4.png" alt="Memory" aspect="landscape" tone="warm" />
          </div>
          <div className="section-gallery__item reveal reveal--delay-1 reveal--scale">
            <SlotImage src="/images/gallery/5.png" alt="Memory" aspect="portrait" tone="cool" />
          </div>
        </div>
        <p className="section-gallery__closing reveal">
          A family isn't built in the big moments.
          It's built in the ones you almost forgot to take a picture of.
        </p>
      </div>
    </section>
  );
}
