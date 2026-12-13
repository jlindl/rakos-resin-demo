"use client";

import { useEffect, useRef, useState } from "react";
import { waLink } from "@/lib/site";
import WaIcon from "@/components/WaIcon";

const STEPS = [
  {
    t: "Send us a WhatsApp",
    d: "A few photos of the space, roughly how big it is and what it's used for. You'll get a quick, personal reply from Philip.",
    img: "/img/white-living.webp",
    alt: "A finished white resin floor in a living room",
  },
  {
    t: "See the samples in your space",
    d: "We bring our wide range of samples, blends and colours, so you can see them in your own light, next to your own kitchen and walls.",
    img: "/img/samples.webp",
    alt: "A fan of flake blend samples held up on site",
  },
  {
    t: "We pick the right system",
    d: "PU comfort, metallic or flake, the right prep for your concrete, and the finish that fits how you live or work. One clear recommendation, not a menu.",
    img: "/img/team-site.webp",
    alt: "The Rakos Resin team on site",
  },
  {
    t: "We prepare, pour and finish",
    d: "Most projects take 1 to 5 days. Dust controlled prep, a careful install, and a floor that's ready to live on.",
    img: "/img/philip-pour.webp",
    alt: "Philip working on a freshly laid cream floor",
  },
];

const DWELL = 5000;

/* eslint-disable @next/next/no-img-element */
export default function Easy() {
  const [active, setActive] = useState(0);
  const paused = useRef(false);
  const [cycle, setCycle] = useState(0); // restarts the progress bar

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      if (paused.current) return;
      setActive((a) => (a + 1) % STEPS.length);
      setCycle((c) => c + 1);
    }, DWELL);
    return () => clearInterval(t);
  }, []);

  const pick = (i: number) => {
    setActive(i);
    setCycle((c) => c + 1);
  };

  return (
    <section className="how wrap" id="how">
      <div className="sec-head">
        <span className="mono sec-num">05</span>
        <span className="mono">How it works</span>
        <span className="rule" />
      </div>

      <div className="how-grid" onMouseEnter={() => (paused.current = true)} onMouseLeave={() => (paused.current = false)}>
        <div className="how-media" data-reveal>
          {STEPS.map((s, i) => (
            <img key={s.img} src={s.img} alt={s.alt} loading="lazy" className={i === active ? "on" : ""} aria-hidden={i !== active} />
          ))}
          <span className="how-count mono">
            {String(active + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
          </span>
        </div>

        <div className="how-copy">
          <h2 className="display" data-reveal>You pick the look. We do the thinking.</h2>
          <p className="how-sub" data-reveal data-delay="0.06">
            No jargon, no guesswork. We work out the right system for your space and keep you in the loop from first message to final coat.
          </p>
          <ol className="how-steps">
            {STEPS.map((s, i) => (
              <li key={s.t} className={i === active ? "on" : ""}>
                <button type="button" onClick={() => pick(i)} aria-expanded={i === active}>
                  <span className="how-n mono">{String(i + 1).padStart(2, "0")}</span>
                  <span className="how-t">{s.t}</span>
                </button>
                <div className="how-d">
                  <p>{s.d}</p>
                </div>
                <i className="how-bar" key={i === active ? `a${cycle}` : `i${i}`} />
              </li>
            ))}
          </ol>
          <a className="btn" href={waLink("Hi Philip, here are some photos of my space. What would you recommend?")} target="_blank" rel="noopener">
            <WaIcon /> Start with a message <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
