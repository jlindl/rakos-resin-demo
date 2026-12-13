import WaIcon from "@/components/WaIcon";
import { waLink } from "@/lib/site";

export default function Nav({ home = true }: { home?: boolean }) {
  const b = home ? "" : "/";
  return (
    <header className={`nav${home ? " on-dark" : ""}`}>
      <a href={home ? "#top" : "/"} className="brand" aria-label="Rakos Resin home">
        <span className="rr" aria-hidden />
        <span className="brand-name">Rakos Resin</span>
      </a>
      <nav className="nav-links" aria-label="Main">
        <a className="link-u" href={`${b}#systems`}>Floors</a>
        <a className="link-u" href={`${b}#process`}>Process</a>
        <a className="link-u" href={`${b}#materials`}>Materials</a>
        <a className="link-u" href="/gallery">Gallery</a>
        <a className="link-u" href={`${b}#reviews`}>Reviews</a>
      </nav>
      <a className="btn" href={waLink()} target="_blank" rel="noopener">
        <WaIcon /> <span>WhatsApp<span className="label-long"> Philip</span></span>
      </a>
    </header>
  );
}
