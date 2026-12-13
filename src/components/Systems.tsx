"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { waLink } from "@/lib/site";
import WaIcon from "@/components/WaIcon";

gsap.registerPlugin(ScrollTrigger);

/* eslint-disable @next/next/no-img-element */
export default function Systems() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".pu-media img",
        { yPercent: -10 },
        { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".pu-media", start: "top bottom", end: "bottom top", scrub: true } }
      );
      gsap.fromTo(
        ".pu-media",
        { clipPath: "inset(12% 8% 12% 8% round 6px)" },
        { clipPath: "inset(0% 0% 0% 0% round 6px)", ease: "power2.out", scrollTrigger: { trigger: ".pu-media", start: "top 90%", end: "top 30%", scrub: 0.6 } }
      );
      gsap.utils.toArray<HTMLElement>(".panel").forEach((p, i) => {
        gsap.fromTo(
          p,
          { y: 80 + i * 60 },
          { y: 0, ease: "none", scrollTrigger: { trigger: ".duo", start: "top bottom", end: "top 30%", scrub: 0.6 } }
        );
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="systems wrap" id="systems" ref={root}>
      <div className="sec-head">
        <span className="mono sec-num">03</span>
        <span className="mono">The floors</span>
        <span className="rule" />
      </div>

      <div className="sys-intro">
        <h2 className="display" data-reveal>Three systems. One right answer for your space.</h2>
        <p data-reveal data-delay="0.1">
          You don&apos;t need to know the difference between polyurethane and epoxy. Tell us how the space is used and the look you love, and we&apos;ll recommend the system that suits it.
        </p>
      </div>

      <article className="pu">
        <div className="pu-media">
          <span className="pu-badge mono">Our signature system</span>
          <img src="/img/white-sitting.webp" alt="Seamless white resin floor running from a kitchen island into a living area" loading="lazy" style={{ objectPosition: "45% 60%" }} />
        </div>
        <div className="pu-copy">
          <div>
            <span className="mono muted">Domestic · Commercial · Supplied by Arturo</span>
            <h3 className="display">PU Comfort</h3>
            <p className="lead">
              Our most premium and reliable floor. A polyurethane resin system with a little give, so it feels comfortable underfoot, with the calm, seamless look of a poured surface.
            </p>
          </div>
          <ul className="ticks">
            <li><span><strong>Comfortable underfoot.</strong> Flexible PU, so it&apos;s kinder to stand and walk on all day.</span></li>
            <li><span><strong>Seamless and easy to clean.</strong> Liquids can&apos;t soak in and there are no joins to trap dirt.</span></li>
            <li><span><strong>Works with underfloor heating.</strong> Ideal for open plan kitchens and living spaces.</span></li>
            <li><span><strong>Almost any colour.</strong> The soft whites and creams you see here, or a shade made for your space.</span></li>
          </ul>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "center", justifyContent: "space-between" }}>
            <div className="swatches" aria-label="Example colours">
              <i style={{ background: "#f6f3ed" }} />
              <i style={{ background: "#ece4d6" }} />
              <i style={{ background: "#d9d2c6" }} />
              <i style={{ background: "#b9b3a9" }} />
              <i style={{ background: "#7d7a74" }} />
              <span className="mono muted" style={{ marginLeft: 8 }}>+ samples on site</span>
            </div>
            <a className="btn" href={waLink("Hi Philip, I'd love a PU Comfort floor. Can we talk about my space?")} target="_blank" rel="noopener">
              <WaIcon /> Ask about PU Comfort <span className="arrow">→</span>
            </a>
          </div>
          <div className="pu-thumbs">
            <img src="/img/white-dining.webp" alt="White resin floor in a dining room" loading="lazy" />
            <img src="/img/philip-pour.webp" alt="Philip working on a cream resin floor" loading="lazy" style={{ objectPosition: "55% 70%" }} />
            <img src="/img/white-kitchen-2.webp" alt="Large open plan kitchen with a gloss resin floor" loading="lazy" />
          </div>
        </div>
      </article>

      <div className="duo">
        <article className="panel">
          <img src="/img/metallic-red.webp" alt="Red and black metallic epoxy floor in a dark room" loading="lazy" />
          <img className="alt" src="/img/metallic-gold.webp" alt="" loading="lazy" />
          <span className="mono" style={{ opacity: 0.8 }}>Epoxy resin · Statement floors</span>
          <h3 className="display">Metallic Epoxy</h3>
          <p>
            The floor people stop and stare at. Metallic pigments swirl through the epoxy as it&apos;s laid, so every floor has its own depth, movement and high gloss shine. No two are the same.
          </p>
          <div className="chips"><span>Bold colours</span><span>Deep gloss</span><span>One of a kind</span></div>
        </article>
        <article className="panel">
          <img src="/img/flake-mclaren.webp" alt="Grey flake resin floor in a garage with a supercar" loading="lazy" style={{ objectPosition: "50% 70%" }} />
          <img className="alt" src="/img/flake-hex.webp" alt="" loading="lazy" />
          <span className="mono" style={{ opacity: 0.8 }}>Garages · Workshops · Utility</span>
          <h3 className="display">Flake Systems</h3>
          <p>
            Built for hard work. Coloured flakes are broadcast into the resin for a textured, hard wearing finish that&apos;s designed for garages, workshops and the spaces that take a beating.
          </p>
          <div className="chips"><span>Extremely durable</span><span>Textured finish</span><span>Easy to clean</span></div>
        </article>
      </div>
      <div className="see-more">
        <a className="btn btn--ghost" href="/gallery">See more of our work <span className="arrow">→</span></a>
      </div>
    </section>
  );
}
