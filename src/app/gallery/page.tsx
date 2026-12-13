import type { Metadata } from "next";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import GalleryGrid from "@/components/GalleryGrid";
import Contact from "@/components/Contact";
import WaIcon from "@/components/WaIcon";
import { BLENDS } from "@/lib/gallery";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery | Rakos Resin",
  description: "Resin floors installed by Rakos Resin: homes, metallic epoxy, garages and flake systems.",
};

/* eslint-disable @next/next/no-img-element */
export default function Gallery() {
  return (
    <>
      <Motion />
      <Nav home={false} />
      <main>
        <section className="g-head wrap">
          <span className="mono muted">Gallery</span>
          <div className="g-head-row">
            <h1 className="display">The work.</h1>
            <p>
              Floors we&apos;ve prepared, poured and finished across homes, garages, workshops and commercial spaces. Tap any photo to see it bigger.
            </p>
          </div>
          <GalleryGrid />
        </section>

        <section className="blends wrap">
          <div className="blends-copy">
            <span className="mono muted">Samples</span>
            <h2 className="display">A few of our flake blends.</h2>
            <p>These are just some of the blends and colours we bring to every visit, so you can see them in your own space before you choose.</p>
            <a className="btn" href={waLink("Hi Philip, I'd like to see some samples for my floor.")} target="_blank" rel="noopener">
              <WaIcon /> Ask to see samples <span className="arrow">→</span>
            </a>
          </div>
          <div className="blends-grid">
            {BLENDS.map((b, i) => (
              <img key={b} src={b} alt={`Flake blend sample ${i + 1}`} loading="lazy" width={600} height={600} />
            ))}
          </div>
        </section>

        <Contact />
      </main>
      <div className="sticky">
        <a className="btn" href={waLink()} target="_blank" rel="noopener">
          <WaIcon /> WhatsApp Philip <span className="arrow">→</span>
        </a>
      </div>
    </>
  );
}
