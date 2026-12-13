"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;

    if (!reduce) {
      lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

      // anchor links go through lenis
      document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
        a.addEventListener("click", (e) => {
          const id = a.getAttribute("href");
          if (!id || id === "#") return;
          const el = document.querySelector(id);
          if (!el) return;
          e.preventDefault();
          lenis?.scrollTo(el as HTMLElement, { offset: -10, duration: 1.4 });
        });
      });
    }

    // generic reveals
    const els = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    els.forEach((el) => {
      if (reduce) return;
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "expo.out",
        delay: Number(el.dataset.delay || 0),
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });

    // magnetic + glow buttons
    const btns = document.querySelectorAll<HTMLElement>(".btn");
    const cleanups: (() => void)[] = [];
    if (!reduce && window.matchMedia("(pointer: fine)").matches) {
      btns.forEach((b) => {
        const move = (e: PointerEvent) => {
          const r = b.getBoundingClientRect();
          const x = e.clientX - r.left;
          const y = e.clientY - r.top;
          b.style.setProperty("--mx", `${x}px`);
          b.style.setProperty("--my", `${y}px`);
          gsap.to(b, { x: (x - r.width / 2) * 0.18, y: (y - r.height / 2) * 0.3, duration: 0.6, ease: "power3.out" });
        };
        const leave = () => gsap.to(b, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.45)" });
        b.addEventListener("pointermove", move);
        b.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          b.removeEventListener("pointermove", move);
          b.removeEventListener("pointerleave", leave);
        });
      });
    }

    // nav state + sticky cta
    const nav = document.querySelector(".nav");
    const sticky = document.querySelector(".sticky");
    const final = document.querySelector("#contact");
    const onScroll = () => {
      const y = window.scrollY;
      nav?.classList.toggle("is-scrolled", y > 40);
      const pastHero = y > window.innerHeight * 0.75;
      let inFinal = false;
      if (final) {
        const r = final.getBoundingClientRect();
        inFinal = r.top < window.innerHeight * 0.85;
      }
      sticky?.classList.toggle("show", pastHero && !inFinal);
      const probeY = window.innerHeight - 50;
      let dark = false;
      document.querySelectorAll(".materials, .final, .card-step.dark-probe").forEach((d) => {
        const r = d.getBoundingClientRect();
        if (r.top < probeY && r.bottom > probeY) dark = true;
      });
      sticky?.classList.toggle("on-dark", dark);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("scroll", onScroll);
      cleanups.forEach((c) => c());
      window.removeEventListener("load", onLoad);
      lenis?.destroy();
    };
  }, []);

  return null;
}
