"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { REVIEWS } from "@/lib/site";

export default function Reviews() {
  const [i, setI] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const paused = useRef(false);

  const go = useCallback((n: number) => setI((n + REVIEWS.length) % REVIEWS.length), []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const quotes = el.querySelectorAll<HTMLElement>(".quote");
    quotes.forEach((q, k) => {
      if (k === i) {
        gsap.fromTo(q, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, ease: "expo.out" });
      } else {
        gsap.to(q, { opacity: 0, y: -12, duration: 0.4, ease: "power2.in" });
      }
    });
  }, [i]);

  useEffect(() => {
    const t = setInterval(() => {
      if (!paused.current) setI((n) => (n + 1) % REVIEWS.length);
    }, 7000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="reviews wrap" id="reviews">
      <div className="sec-head">
        <span className="mono sec-num">06</span>
        <span className="mono">What customers say</span>
        <span className="rule" />
      </div>
      <div className="rev-grid">
        <div className="score" data-reveal>
          <div className="big">5.0</div>
          <span className="stars" aria-hidden>★★★★★</span>
          <p style={{ margin: 0 }}>
            Rated 5.0 from <strong>21 Google reviews</strong>.
          </p>
        </div>
        <div
          onMouseEnter={() => (paused.current = true)}
          onMouseLeave={() => (paused.current = false)}
        >
          <div className="quote-wrap" ref={wrap}>
            {REVIEWS.map((r, k) => (
              <figure className={`quote${k === i ? " on" : ""}`} key={r.name} aria-hidden={k !== i} style={{ margin: 0, opacity: k === 0 ? 1 : 0 }}>
                <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
                <cite className="mono">{r.name} · Google review</cite>
              </figure>
            ))}
          </div>
          <div className="rev-ctrl">
            <button aria-label="Previous review" onClick={() => go(i - 1)}>←</button>
            <button aria-label="Next review" onClick={() => go(i + 1)}>→</button>
            <span className="mono muted rev-count">
              {String(i + 1).padStart(2, "0")} / {String(REVIEWS.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
