import Motion from "@/components/Motion";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import LayerStack from "@/components/LayerStack";
import Systems from "@/components/Systems";
import Materials from "@/components/Materials";
import Easy from "@/components/Easy";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import { waLink } from "@/lib/site";

const FAQ = [
  {
    q: "What does a resin floor cost?",
    a: "Every floor is priced on the space, the condition of the concrete and the system you choose. Send us a few photos and the rough size on WhatsApp and we'll take it from there.",
  },
  {
    q: "How long does it take?",
    a: "Most projects take 1 to 5 days, depending on the size of the space, the preparation needed and the system.",
  },
  {
    q: "How long will it last?",
    a: "Installed resin floors can last 20+ years, depending on the system, the traffic and how they're looked after. We'll tell you exactly how to care for yours.",
  },
  {
    q: "Can it go over my existing tiles?",
    a: "Often, yes. Resin can be installed over tiles or used to resurface worn concrete. We'll check what's there when we visit and tell you honestly what's best.",
  },
  {
    q: "Will it scratch?",
    a: "Resin floors are highly scratch resistant, but like any floor they can be marked by sharp objects. Felt pads on furniture go a long way.",
  },
  {
    q: "Which system is right for me?",
    a: "That's our job. Homes and calm commercial spaces usually suit PU Comfort, statement rooms suit Metallic Epoxy, and garages and workshops suit a Flake System. We'll recommend the right one after seeing your space.",
  },
];

export default function Home() {
  return (
    <>
      <Motion />
      <header className="nav on-dark">
        <a href="#top" className="brand" aria-label="Rakos Resin home">
          <span className="rr" aria-hidden />
          <span className="brand-name">Rakos Resin</span>
        </a>
        <nav className="nav-links" aria-label="Main">
          <a className="link-u" href="#systems">Floors</a>
          <a className="link-u" href="#process">Process</a>
          <a className="link-u" href="#materials">Materials</a>
          <a className="link-u" href="#reviews">Reviews</a>
        </nav>
        <a className="btn" href={waLink()} target="_blank" rel="noopener">
          <span className="dot" /> <span>WhatsApp<span className="label-long"> Philip</span></span>
        </a>
      </header>

      <main>
        <Hero />
        <Manifesto />
        <LayerStack />
        <Systems />
        <Materials />
        <Easy />
        <Reviews />

        <section className="industrial wrap" id="industrial">
          <div className="ind-row">
            <div>
              <span className="mono muted">07 · Industrial</span>
              <h2 className="display">Heavy duty floors, too.</h2>
            </div>
            <div className="ind-list">
              <span>MMA</span>
              <span>Epoxy self levelling</span>
              <span>Epoxy high build</span>
              <span>Polyurethane screed</span>
            </div>
            <a className="link-u" href={waLink("Hi Philip, I have an industrial flooring project I'd like to talk about.")} target="_blank" rel="noopener">
              Talk industrial →
            </a>
          </div>
        </section>

        <section className="faq wrap" id="faq">
          <div className="faq-grid">
            <div>
              <span className="mono muted">Questions</span>
              <h2 className="display" style={{ marginTop: 16 }}>Good to know.</h2>
            </div>
            <div className="qa">
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>
                    {f.q}
                    <span className="pm" aria-hidden />
                  </summary>
                  <div className="ans">{f.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <div className="sticky">
        <a className="btn" href={waLink()} target="_blank" rel="noopener">
          <span className="dot" /> WhatsApp Philip <span className="arrow">→</span>
        </a>
      </div>
    </>
  );
}
