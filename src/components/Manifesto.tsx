"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT =
  "Resin is a liquid floor. It's poured over prepared concrete, levels itself and cures into one solid, seamless surface that's built to take years of daily life.";

const SPECS = [
  { n: "01", t: "Seamless", d: "No grout lines, no joins, nothing for dirt or spills to sink into. One continuous surface wall to wall.", v: "One surface" },
  { n: "02", t: "Tough", d: "Highly scratch and chemical resistant, and liquids sit on the surface instead of soaking in. Sharp objects can still mark it, and we'll tell you honestly how to look after it.", v: "Built for wear" },
  { n: "03", t: "Long lasting", d: "Installed resin floors can last 20+ years, depending on the system, the traffic and how they're looked after.", v: "20+ years" },
  { n: "04", t: "Quick", d: "Most projects take 1 to 5 days from bare concrete to finished floor.", v: "1 to 5 days" },
  { n: "05", t: "Goes over what's there", d: "Resin can resurface worn concrete or go straight over existing tiles.", v: "Less mess" },
];

export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = el.querySelectorAll(".w");
    const st = gsap.to(words, {
      opacity: 1,
      stagger: 0.05,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
    });
    return () => {
      st.scrollTrigger?.kill();
      st.kill();
    };
  }, []);

  return (
    <section className="manifesto wrap" id="why">
      <div className="sec-head">
        <span className="mono sec-num">01</span>
        <span className="mono">What is resin?</span>
        <span className="rule" />
      </div>
      <p className="display manifesto-text" ref={ref}>
        {STATEMENT.split(" ").map((w, i) => (
          <span key={i}>
            <span className="w">{w}</span>{" "}
          </span>
        ))}
      </p>

      <div className="specs">
        {SPECS.map((s, i) => (
          <div className="spec-row" key={s.n} data-reveal data-delay={i * 0.04}>
            <span className="mono muted">{s.n}</span>
            <h3 className="display">{s.t}</h3>
            <p>{s.d}</p>
            <span className="mono val">{s.v}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
