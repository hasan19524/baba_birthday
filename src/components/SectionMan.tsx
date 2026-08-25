'use client';

import { SlotImage } from '@/components/SlotImage';

export function SectionMan() {
  return (
    <section className="section-man" id="man">
      <div className="section-man__inner">
        <span className="section-man__label reveal">The Man</span>
        <h2 className="section-man__heading reveal reveal--delay-1">
          Not the version from a birthday speech.<br />
          The real one.
        </h2>
        <div className="section-man__grid">
          <div className="section-man__main reveal reveal--scale">
            <SlotImage src="/images/man/main.png" alt="Baba" aspect="portrait" tone="warm-deep" />
          </div>
          <div className="section-man__side">
            <div className="section-man__side-photo reveal reveal--delay-1 reveal--scale">
              <SlotImage src="/images/man/side.png" alt="Baba candid" aspect="portrait" tone="cool" />
            </div>
            <p className="section-man__copy reveal reveal--delay-2">
              He can talk to absolutely anyone. The shopkeeper, the
              neighbor, a stranger at a wedding — within two minutes
              he's laughing with them like they've been friends for years.
              He walks into a room and it just feels lighter.
            </p>
            <p className="section-man__copy reveal reveal--delay-3">
              He overthinks everything. Worries about things that haven't
              happened yet. And then laughs at himself for worrying.
              Sometimes he does things that make absolutely no sense,
              and then looks at you like even he's surprised.
            </p>
            <p className="section-man__note reveal reveal--delay-4">
              Life hasn't always been kind to him. People he trusted
              have let him down. But he never let any of it make him
              bitter. He still chooses to be the person who makes
              everyone else feel okay.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
