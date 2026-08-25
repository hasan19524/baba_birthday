'use client';

import { SlotImage } from '@/components/SlotImage';

export function SectionFinal() {
  return (
    <section className="section-final" id="final">
      <div className="section-final__portrait reveal reveal--scale">
        <SlotImage src="/images/final/portrait.png" alt="Baba" aspect="portrait" tone="warm" />
      </div>
      <div className="section-final__message">
        <h2 className="section-final__heading reveal reveal--delay-1">
          Happy Birthday, Baba.
        </h2>
        <p className="section-final__copy reveal reveal--delay-2">
          You sometimes worry that you're not doing enough.
          That you could be doing more. That maybe you haven't
          quite gotten it right. We understand that about you —
          this quiet weight you carry, this need to be everything
          for everyone.
        </p>
        <p className="section-final__copy reveal reveal--delay-3">
          But here's what we see when we look at the life you've built:
          a family that feels safe, children who never had to wonder
          if they were loved, and a home that held together because
          you held it together. You gave us things you didn't have to
          give. You protected us from problems we didn't even know
          existed. And you did all of this while still being a person
          — with your own worries, your own imperfections, your own
          dreams you're still figuring out.
        </p>
        <p className="section-final__copy reveal reveal--delay-4">
          We don't need you to be a superhero.
          We just need you to know — we see you.
          And we love what we see.
        </p>
        <p className="section-final__signature reveal reveal--delay-4">
          With love, always — Hasan, Faiyza & Danish.
        </p>
      </div>
      <div className="section-final__line" aria-hidden="true" />
    </section>
  );
}
