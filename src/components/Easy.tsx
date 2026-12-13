"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { waLink } from "@/lib/site";
import WaIcon from "@/components/WaIcon";

gsap.registerPlugin(ScrollTrigger);

/* eslint-disable @next/next/no-img-element */
export default function Easy() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 901px)", () => {
        const track = el.querySelector<HTMLElement>(".track");
        if (!track) return;
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${dist()}`,
            pin: el.querySelector(".easy-pin"),
            scrub: 0.7,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="easy" id="how" ref={root}>
      <div className="easy-pin">
        <div className="wrap">
          <div className="sec-head">
            <span className="mono sec-num">05</span>
            <span className="mono">How it works</span>
            <span className="rule" />
          </div>
          <h2 className="display">You pick the look. We do the thinking.</h2>
          <p className="sub">
            No jargon, no guesswork. We work out exactly which system suits your space, how it&apos;s used and the finish you want, and we keep you in the loop from first message to final coat.
          </p>
        </div>

        <div className="track">
          <div className="card-step">
            <span className="n">01</span>
            <div>
              <h3 className="display">Send us a WhatsApp</h3>
              <p>A few photos of the space, roughly how big it is and what it&apos;s used for. You&apos;ll get a quick, personal reply from Philip.</p>
            </div>
          </div>
          <div className="card-step">
            <span className="n">02</span>
            <div>
              <h3 className="display">See the samples in your space</h3>
              <p>We bring our wide range of samples, blends and colours, so you can see them in your own light, next to your own kitchen and walls.</p>
              <div className="swatch-fan" aria-hidden>
                <i style={{ background: "#f4f0e8", ["--r" as string]: "-8deg" }} />
                <i style={{ background: "#e5ddcf", ["--r" as string]: "-3deg" }} />
                <i style={{ background: "#c9c2b6", ["--r" as string]: "2deg" }} />
                <i style={{ background: "linear-gradient(135deg,#2a2a2c,#8c7a52)", ["--r" as string]: "6deg" }} />
                <i style={{ background: "radial-gradient(circle at 30% 30%,#ddd 0 2px,transparent 3px) 0 0/9px 9px, #55565a", ["--r" as string]: "11deg" }} />
              </div>
            </div>
          </div>
          <div className="card-step">
            <span className="n">03</span>
            <div>
              <h3 className="display">We specify the right system</h3>
              <p>PU comfort, metallic or flake, the right preparation for your concrete, and the finish that fits how you live or work. You get one clear recommendation, not a menu.</p>
            </div>
          </div>
          <div className="card-step img">
            <img src="/img/grinding.webp" alt="Diamond grinders with dust extraction preparing a concrete floor" loading="lazy" />
            <div className="inner">
              <span className="mono" style={{ opacity: 0.8 }}>04</span>
              <h3 className="display" style={{ marginTop: 10 }}>We prepare, pour and finish</h3>
              <p>Most projects take 1 to 5 days. Dust controlled prep, a careful install, and a floor that&apos;s ready to live on.</p>
            </div>
          </div>
          <div className="card-step" style={{ background: "var(--graphite)", color: "var(--cream)", borderColor: "var(--graphite)" }}>
            <span className="n" style={{ color: "rgba(243,239,231,0.12)" }}>→</span>
            <div>
              <h3 className="display">Start with a message</h3>
              <p style={{ color: "rgba(243,239,231,0.8)", marginBottom: 22 }}>Send a photo of your space and we&apos;ll tell you what&apos;s possible.</p>
              <a className="btn btn--light" href={waLink("Hi Philip, here are some photos of my space. What would you recommend?")} target="_blank" rel="noopener">
                <WaIcon /> WhatsApp Philip <span className="arrow">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
