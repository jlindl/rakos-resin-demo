"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { waLink } from "@/lib/site";
import WaIcon from "@/components/WaIcon";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    k: "Layer 0",
    t: "Bare concrete",
    d: "Every floor starts at the slab. A resin floor is only as good as what's under it, so that's where we start: checking the concrete and planning the system around it.",
  },
  {
    k: "Prep",
    t: "Diamond ground, dust controlled",
    d: "We mechanically diamond grind the surface to open it up and take off the weak top layer, with dust control running the whole time. Your home stays clean.",
  },
  {
    k: "Prep",
    t: "Repaired where needed",
    d: "Cracks, holes and damaged areas are repaired where required, so nothing shows through the finished floor.",
  },
  {
    k: "Layer 1",
    t: "Primer",
    d: "A primer soaks into the freshly ground concrete and bonds the whole system to the slab.",
  },
  {
    k: "Layer 2",
    t: "The resin body coat",
    d: "The floor itself goes down: PU comfort, metallic epoxy or flake, in the colour and finish you picked from our samples.",
  },
  {
    k: "Layer 3",
    t: "Seal coat",
    d: "A protective seal finishes the job, adding scratch and chemical resistance and the sheen you want. Then it's one seamless floor.",
  },
];

const PATCHES = [
  { l: "18%", t: "26%", w: "14%", h: "6%" },
  { l: "58%", t: "40%", w: "8%", h: "8%" },
  { l: "34%", t: "68%", w: "20%", h: "4%" },
  { l: "72%", t: "74%", w: "6%", h: "6%" },
];

function Faces({ tag }: { tag?: string }) {
  return (
    <>
      <div className="side-a" />
      <div className="side-b" />
      <div className="top" />
      {tag ? (
        <div className="anchor">
          <span className="tag">{tag}</span>
        </div>
      ) : null}
    </>
  );
}

export default function LayerStack() {
  const root = useRef<HTMLElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const q = gsap.utils.selector(el);
    const steps = q(".step");
    const bars = q(".progress b");
    const primer = q(".l-primer")[0];
    const body = q(".l-body")[0];
    const seal = q(".l-seal")[0];
    const faces = (n: Element) => n.querySelectorAll(".top, .side-a, .side-b");
    const tags = q(".tag");

    // base z of each layer (top of the one below) and exploded offsets
    const base = { primer: 70, body: 74, seal: 104 };
    const gap = { primer: 40, body: 84, seal: 128 };

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set(steps, { opacity: 0 });
        gsap.set(steps[steps.length - 1], { opacity: 1, y: 0 });
        gsap.set(primer, { z: base.primer });
        gsap.set(body, { z: base.body });
        gsap.set(seal, { z: base.seal });
        gsap.set(q(".grind-marks, .repairs"), { opacity: 1 });
        gsap.set(q(".stack-cta"), { opacity: 1 });
        gsap.set(bars, { scaleX: 1 });
        return;
      }

      gsap.set(steps[0], { opacity: 1, y: 0 });
      gsap.set(primer, { z: base.primer + 420 });
      gsap.set(body, { z: base.body + 520 });
      gsap.set(seal, { z: base.seal + 620 });
      gsap.set([faces(primer), faces(body), faces(seal)], { opacity: 0 });
      gsap.set(q(".l-body .top"), { clipPath: "circle(0% at 38% 52%)" });
      gsap.set(tags, { opacity: 0 });
      gsap.set(tags[0], { opacity: 1 });

      const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.4, defaults: { ease: "power3.inOut" } });
      tlRef.current = tl;

      const swap = (i: number, at: number) => {
        tl.to(steps[i - 1], { opacity: 0, y: -14, duration: 0.3, ease: "power2.in" }, at)
          .fromTo(steps[i], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, at + 0.25);
      };
      tl.addLabel("s0", 0).to(bars[0], { scaleX: 1, duration: 0.8, ease: "none" }, 0);

      // 1 grind
      tl.addLabel("s1", 0.8);
      swap(1, 0.8);
      tl.to(q(".dust"), { opacity: 0.9, duration: 0.35, ease: "power2.out" }, 0.9)
        .to(q(".grind-marks"), { opacity: 1, duration: 0.6 }, 1.0)
        .to(q(".dust"), { opacity: 0, duration: 0.5 }, 1.35)
        .to(bars[1], { scaleX: 1, duration: 0.8, ease: "none" }, 0.9);

      // 2 repair
      tl.addLabel("s2", 1.8);
      swap(2, 1.8);
      tl.set(q(".repairs"), { opacity: 1 }, 1.95)
        .fromTo(q(".repairs span"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.08, duration: 0.4, ease: "back.out(2)" }, 2.0)
        .to(bars[2], { scaleX: 1, duration: 0.8, ease: "none" }, 1.9);

      // 3 primer
      tl.addLabel("s3", 2.8);
      swap(3, 2.8);
      tl.to(faces(primer), { opacity: 1, duration: 0.3 }, 2.9)
        .to(primer, { z: base.primer + gap.primer, duration: 0.7, ease: "power3.out" }, 2.9)
        .to(tags[1], { opacity: 1, duration: 0.3 }, 3.3)
        .to(bars[3], { scaleX: 1, duration: 0.8, ease: "none" }, 2.9);

      // 4 body coat pours
      tl.addLabel("s4", 3.8);
      swap(4, 3.8);
      tl.to(faces(body), { opacity: 1, duration: 0.25 }, 3.9)
        .to(body, { z: base.body + gap.body, duration: 0.7, ease: "power3.out" }, 3.9)
        .to(q(".l-body .top"), { clipPath: "circle(120% at 38% 52%)", duration: 0.6, ease: "power2.out" }, 4.0)
        .fromTo(q(".l-body .top"), { "--gx": "-120%" }, { "--gx": "220%", duration: 0.8, ease: "power1.inOut" }, 4.3)
        .to(tags[2], { opacity: 1, duration: 0.3 }, 4.35)
        .to(bars[4], { scaleX: 1, duration: 0.8, ease: "none" }, 3.9);

      // 5 seal
      tl.addLabel("s5", 4.8);
      swap(5, 4.8);
      tl.to(faces(seal), { opacity: 1, duration: 0.25 }, 4.9)
        .to(seal, { z: base.seal + gap.seal, duration: 0.6, ease: "power3.out" }, 4.9)
        .to(tags[3], { opacity: 1, duration: 0.3 }, 5.2)
        .to(bars[5], { scaleX: 1, duration: 0.7, ease: "none" }, 4.9);

      // collapse into one floor
      tl.to(tags, { opacity: 0, duration: 0.25 }, 5.55)
        .to(primer, { z: base.primer, duration: 0.6 }, 5.6)
        .to(body, { z: base.body, duration: 0.6 }, 5.6)
        .to(seal, { z: base.seal, duration: 0.6 }, 5.6)
        .fromTo(q(".l-seal .top"), { "--gx": "-120%" }, { "--gx": "220%", duration: 0.7, ease: "power1.inOut" }, 6.0)
        .to(q(".final-tag"), { opacity: 1, duration: 0.3 }, 6.1)
        // hold the finished floor, then ease back to bare concrete before the loop restarts
        .to([faces(primer), faces(body), faces(seal), q(".grind-marks"), q(".repairs"), q(".final-tag")], { opacity: 0, duration: 0.6, ease: "power2.inOut" }, 8.6)
        .to(steps[5], { opacity: 0, duration: 0.4 }, 8.7)
        .to(steps[0], { opacity: 1, y: 0, duration: 0.4 }, 9.0)
        .to(bars, { scaleX: 0, duration: 0.5, ease: "power2.inOut" }, 8.7);

      // real time: a little slower than the timeline units, and only while it's on screen
      tl.timeScale(0.85);
      ScrollTrigger.create({
        trigger: el,
        start: "top 65%",
        end: "bottom 20%",
        onEnter: () => tl.play(),
        onEnterBack: () => tl.play(),
        onLeave: () => tl.pause(),
        onLeaveBack: () => tl.pause(),
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className="stack-sec" ref={root} id="process">
      <div className="stack-pin wrap">
        <div className="stack-copy">
          <div className="sec-head" style={{ marginBottom: 0 }}>
            <span className="mono sec-num">02</span>
            <span className="mono">Built in layers</span>
          </div>
          <h2 className="display">From bare concrete to finished floor.</h2>
          <div className="steps" aria-live="polite">
            {STEPS.map((s, i) => (
              <div className="step" key={i} style={i === 0 ? { opacity: 1, transform: "none" } : undefined}>
                <span className="mono">
                  {String(i + 1).padStart(2, "0")} · {s.k}
                </span>
                <h3 className="display">{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
          <div className="progress" role="group" aria-label="Jump to a layer">
            {STEPS.map((st, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show step ${i + 1}: ${st.t}`}
                onClick={() => tlRef.current?.play(`s${i}`)}
              >
                <i>
                  <b />
                </i>
              </button>
            ))}
          </div>
          <a className="btn stack-cta" href={waLink("Hi Philip, can you tell me which resin system would suit my space?")} target="_blank" rel="noopener">
            <WaIcon /> Ask which system suits you <span className="arrow">→</span>
          </a>
        </div>

        <div className="scene" aria-hidden>
          <div className="iso">
            <div className="layer l-concrete">
              <Faces tag="Prepared concrete" />
              <div className="grind-marks" />
              <div className="repairs">
                {PATCHES.map((p, i) => (
                  <span key={i} style={{ left: p.l, top: p.t, width: p.w, height: p.h }} />
                ))}
              </div>
              <div className="dust" />
            </div>
            <div className="layer l-primer">
              <Faces tag="Primer" />
            </div>
            <div className="layer l-body">
              <Faces tag="Resin body coat" />
            </div>
            <div className="layer l-seal">
              <Faces tag="Seal coat" />
              <div className="anchor">
                <span className="tag final-tag">One seamless floor</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
