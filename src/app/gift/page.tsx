'use client';

import { useEffect, useRef, useState } from 'react';

const FAMILY_WHATSAPP_GROUP_URL = 'https://chat.whatsapp.com/EMZQrlPjB2e3n7513kXYtA?s=sh&p=a&ilr=4';

export default function GiftPage() {
  const [showContent, setShowContent] = useState(false);
  const [countNum, setCountNum] = useState(3);
  const [countVisible, setCountVisible] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    startCountdown();
  }, []);

  const startCountdown = () => {
    const numbers = [3, 2, 1];
    let i = 0;

    const showNext = () => {
      if (i >= numbers.length) {
        setCountVisible(false);
        setTimeout(() => setShowContent(true), 600);
        return;
      }

      setCountNum(numbers[i]);
      setCountVisible(true);

      setTimeout(() => {
        setCountVisible(false);
        i++;
        setTimeout(showNext, 400);
      }, 1000);
    };

    showNext();
  };

  return (
    <main className="gift">
      <a href="/celebration" className="gift__back">
        <span className="gift__back-arrow">←</span>
        <span>Back</span>
      </a>

      {/* Countdown — shows immediately */}
      {!showContent && (
        <div className="gift__countdown">
          <span className={`gift__count-num ${countVisible ? 'gift__count-num--visible' : 'gift__count-num--exit'}`}>
            {countNum}
          </span>
        </div>
      )}

      {/* Content — revealed after countdown */}
      {showContent && (
        <div className="gift__content">
          <span className="gift__label">A little something from us.</span>

          <div className="gift__photo">
            <img
              src="/images/gift/family.png"
              alt="Our family"
              className="gift__photo-img"
            />
            <div className="gift__photo-fallback">
              <div className="img-slot img-slot--landscape img-slot--warm-deep" />
            </div>
          </div>

          <div className="gift__msg-body">
            <p>
              We know you try, Baba. We know how much you think about
              whether you&apos;re doing enough, whether you could have
              done something better, whether we have everything we need.
              You carry that weight more than you realize.
            </p>
            <p>
              But you don&apos;t always have to worry about that with us.
              You&apos;ve given us more than things — you&apos;ve given us
              the feeling that no matter what happens, someone is behind us.
              And if there ever comes a time when you need something,
              anything at all, we hope you&apos;ll remember that you have
              us too.
            </p>
            <p>
              You have spent so much of your life looking after us.
              Let us look after you sometimes.
            </p>
          </div>

          <div className="gift__divider" />

          <div className="gift__closing">
            <p className="gift__closing-text">
              You will always be our Baba,<br />
              and we&apos;ll always be here.
            </p>
            <p className="gift__birthday">Happy Birthday, Baba.</p>
            <p className="gift__signature">
              With love — Hasan, Faiyza & Danish.
            </p>
          </div>

          <a
            href={FAMILY_WHATSAPP_GROUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="gift__whatsapp"
          >
            <span>Talk to us</span>
            <span className="gift__whatsapp-arrow">→</span>
          </a>
        </div>
      )}
    </main>
  );
}
