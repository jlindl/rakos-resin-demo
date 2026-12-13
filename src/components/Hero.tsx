"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { waLink } from "@/lib/site";
import WaIcon from "@/components/WaIcon";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pour = el.querySelector("#pour-path");
    const img = el.querySelector(".hero-media img");
    const lines = el.querySelectorAll(".hero h1 .line > span");
    const fades = el.querySelectorAll("[data-hero-fade]");

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set(pour, { attr: { transform: "translate(0,-0.2)" } });
        gsap.set([lines, fades], { opacity: 1, y: 0 });
        return;
      }
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(pour, { attr: { transform: "translate(0,0.6)" } }, { attr: { transform: "translate(0,-0.2)" }, duration: 1.5, ease: "power3.inOut" })
        .fromTo(img, { scale: 1.18 }, { scale: 1.04, duration: 2.6, ease: "power2.out" }, 0)
        .fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: 1.2, stagger: 0.08 }, 0.3)
        .fromTo(fades, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.06 }, 0.55);

      // gentle parallax out
      gsap.to(img, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    }, el);

    // cursor led sheen, like light moving across a gloss floor
    const sheen = el.querySelector<HTMLElement>(".sheen");
    const onMove = (e: PointerEvent) => {
      if (!sheen) return;
      const r = el.getBoundingClientRect();
      gsap.to(sheen, {
        "--sx": `${((e.clientX - r.left) / r.width) * 100}%`,
        "--sy": `${Math.max(55, ((e.clientY - r.top) / r.height) * 100)}%`,
        duration: 1.2,
        ease: "power3.out",
      });
    };
    if (!reduce) el.addEventListener("pointermove", onMove);
    return () => {
      ctx.revert();
      el.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section className="hero" ref={root} id="top">
      <svg width="0" height="0" aria-hidden style={{ position: "absolute" }}>
        <clipPath id="pour-clip" clipPathUnits="objectBoundingBox">
          <path
            id="pour-path"
            transform="translate(0,0.6)"
            d="M0,0.07 C0.12,0.02 0.22,0.11 0.36,0.06 C0.5,0.01 0.62,0.1 0.76,0.05 C0.86,0.02 0.94,0.06 1,0.04 L1,1.4 L0,1.4 Z"
          />
        </clipPath>
      </svg>

      <div className="hero-media" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <picture>
          <source media="(max-width: 700px)" srcSet="/img/white-living-m.webp" />
          <img src="/img/white-living.webp" alt="" fetchPriority="high" />
        </picture>
        <div className="sheen" />
      </div>

      <div className="hero-inner wrap">
        <div className="hero-top">
          <span className="mono" data-hero-fade style={{ opacity: 0 }}>
            Resin flooring · Homes and commercial spaces
          </span>
          <span className="mono loc" data-hero-fade style={{ opacity: 0 }}>
            Leixlip, Co. Kildare
          </span>
        </div>

        <div>
          <h1 className="display">
            <span className="line"><span>Resin floors,</span></span>
            <span className="line"><span>poured seamless.</span></span>
          </h1>

          <div className="hero-bottom">
            <div>
              <p className="hero-lede" data-hero-fade style={{ opacity: 0 }}>
                Premium PU comfort, metallic and flake resin floors. Prepared, poured and finished by Rakos Resin, with the right system chosen for your space.
              </p>
              <div className="hero-ctas" data-hero-fade style={{ opacity: 0 }}>
                <a className="btn btn--light" href={waLink()} target="_blank" rel="noopener">
                  <WaIcon /> WhatsApp Philip <span className="arrow">→</span>
                </a>
                <a className="btn btn--ghost" href="#systems" style={{ color: "var(--cream)" }}>
                  Explore the floors
                </a>
              </div>
            </div>
            <div className="hero-meta" data-hero-fade style={{ opacity: 0 }}>
              <a className="proof" href="#reviews">
                <span className="stars" aria-hidden>★★★★★</span>
                <span><strong>5.0</strong> from 21 Google reviews</span>
              </a>
              <span className="mono" style={{ opacity: 0.8 }}>PU systems by Arturo · Uzin Utz group</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
