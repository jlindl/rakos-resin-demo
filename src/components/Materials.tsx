export default function Materials() {
  return (
    <section className="materials wrap" id="materials">
      <div className="sec-head">
        <span className="mono sec-num">04</span>
        <span className="mono">The materials</span>
        <span className="rule" />
      </div>

      <div className="mat-head">
        <h2 className="display" data-reveal>Know where your floor comes from.</h2>
        <p data-reveal data-delay="0.1">
          Our PU Comfort floors are made with products from Arturo and UZIN, sister brands in the Uzin Utz group. You get materials you can take real pride in: built to perform, and made with the planet in mind.
        </p>
      </div>

      <div className="makers">
        <div className="maker" data-reveal>
          <div className="name">Arturo</div>
          <p className="role">Resin and cementitious floor finishes that combine performance and design. Made in the Netherlands.</p>
          <ul className="facts">
            <li>
              <span className="mono">01</span>
              <span><strong>Made in a CO2 neutral factory</strong><span className="d">Arturo products are manufactured with CO2 neutral production at a sustainable factory.</span></span>
            </li>
            <li>
              <span className="mono">02</span>
              <span><strong>Solvent free and low emission</strong><span className="d">Healthier indoor air, with key products certified EMICODE EC1 PLUS for low emissions.</span></span>
            </li>
            <li>
              <span className="mono">03</span>
              <span><strong>Recoat, never rip out</strong><span className="d">When a floor eventually tires, it can be lightly ground and recoated in the same or a new colour, so it doesn&apos;t end up in landfill.</span></span>
            </li>
          </ul>
        </div>
        <div className="maker" data-reveal data-delay="0.12">
          <div className="name">UZIN</div>
          <p className="role">Installation systems for screeds and floors, from the German Uzin Utz group, floor specialists for more than a century.</p>
          <ul className="facts">
            <li>
              <span className="mono">01</span>
              <span><strong>The foundation under the finish</strong><span className="d">Primers, smoothing and cementitious products designed to work as one system with the resin on top.</span></span>
            </li>
            <li>
              <span className="mono">02</span>
              <span><strong>Sustainability as a principle</strong><span className="d">Uzin Utz develops its products to conserve resources and support healthy living conditions.</span></span>
            </li>
            <li>
              <span className="mono">03</span>
              <span><strong>Transparent footprint</strong><span className="d">Selected products carry the group&apos;s ECO2 CHOICE label, showing their climate data.</span></span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mat-foot">
        <span>Manufacturer information from Arturo and Uzin Utz published material.</span>
        <a className="link-u" href="#contact" style={{ color: "var(--cream)" }}>Ask to see the samples →</a>
      </div>
    </section>
  );
}
