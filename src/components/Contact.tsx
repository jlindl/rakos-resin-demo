"use client";

import { useState } from "react";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, SOCIALS, waLink } from "@/lib/site";
import WaIcon from "@/components/WaIcon";

const SPACES = ["Home", "Garage or workshop", "Commercial", "Industrial"];

/* eslint-disable @next/next/no-img-element */
export default function Contact() {
  const [name, setName] = useState("");
  const [space, setSpace] = useState("Home");
  const [size, setSize] = useState("");
  const [note, setNote] = useState("");

  const message = [
    `Hi Philip, I'm ${name || "interested in a resin floor"}.`,
    `Space: ${space}${size ? `, roughly ${size} m²` : ""}.`,
    note ? note : "Could you tell me what you'd recommend?",
  ].join("\n");

  return (
    <section className="final wrap" id="contact">
      <div className="final-bg" aria-hidden>
        <img src="/img/metallic-grey.webp" alt="" loading="lazy" />
      </div>
      <div className="final-inner">
        <div>
          <span className="mono" style={{ color: "rgba(243,239,231,0.55)" }}>Start here</span>
          <h2 className="display" style={{ marginTop: 18 }} data-reveal>Tell us about your floor.</h2>
          <p className="lede" data-reveal data-delay="0.08">
            A couple of details and a photo is all we need to point you to the right system. Messages go straight to Philip on WhatsApp.
          </p>
          <div className="direct" data-reveal data-delay="0.14">
            <a href={`tel:${PHONE_TEL}`} className="link-u"><span className="mono">Call</span>{PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`} className="link-u"><span className="mono">Email</span>{EMAIL}</a>
            <span><span className="mono" style={{ color: "rgba(243,239,231,0.5)", width: 70, display: "inline-block" }}>Base</span>Leixlip, Co. Kildare</span>
          </div>
        </div>

        <form
          className="form"
          data-reveal
          data-delay="0.1"
          onSubmit={(e) => {
            e.preventDefault();
            document.getElementById("wa-send")?.click();
          }}
        >
          <div className="field">
            <label className="mono" htmlFor="f-name">Your name</label>
            <input id="f-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="First name" autoComplete="given-name" />
          </div>
          <div className="field">
            <span className="mono" style={{ display: "block", marginBottom: 10, color: "rgba(243,239,231,0.6)" }}>The space</span>
            <div className="choice" role="group" aria-label="Type of space">
              {SPACES.map((s) => (
                <button type="button" key={s} aria-pressed={space === s} onClick={() => setSpace(s)}>{s}</button>
              ))}
            </div>
          </div>
          <div className="field">
            <label className="mono" htmlFor="f-size">Rough size in m² (optional)</label>
            <input id="f-size" value={size} onChange={(e) => setSize(e.target.value)} inputMode="numeric" placeholder="e.g. 40" />
          </div>
          <div className="field">
            <label className="mono" htmlFor="f-note">Anything else? (optional)</label>
            <input id="f-note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Colour ideas, timings, the look you love" />
          </div>
          <a className="btn btn--light" href={waLink(message)} target="_blank" rel="noopener" id="wa-send">
            <WaIcon /> Send on WhatsApp <span className="arrow">→</span>
          </a>
          <small>Opens WhatsApp with your message ready to send. Add photos there.</small>
        </form>
      </div>

      <footer className="footer">
        <span>© 2026 Rakos Resin Ltd · Leixlip, Co. Kildare</span>
        <nav>
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener" className="link-u">{s.label}</a>
          ))}
        </nav>
      </footer>
      <svg className="wordmark" viewBox="0 0 1000 118" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
        <text x="0" y="98" textLength="1000" lengthAdjust="spacingAndGlyphs">RAKOS RESIN</text>
      </svg>
    </section>
  );
}
