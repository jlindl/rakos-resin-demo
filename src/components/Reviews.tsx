import { REVIEWS } from "@/lib/site";

function Card({ r }: { r: (typeof REVIEWS)[number] }) {
  return (
    <figure className="rcard">
      <span className="stars" aria-label="5 stars">★★★★★</span>
      <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
      <figcaption>
        <span className="rname">{r.name}</span>
        <span className="mono muted">Google review</span>
      </figcaption>
    </figure>
  );
}

export default function Reviews() {
  const half = Math.ceil(REVIEWS.length / 2);
  const rows = [REVIEWS.slice(0, half), REVIEWS.slice(half)];
  return (
    <section className="reviews" id="reviews">
      <div className="wrap">
        <div className="sec-head">
          <span className="mono sec-num">06</span>
          <span className="mono">What customers say</span>
          <span className="rule" />
        </div>
        <div className="rev-top">
          <div className="score" data-reveal>
            <div className="big">5.0</div>
            <div>
              <span className="stars" aria-hidden>★★★★★</span>
              <p style={{ margin: 0 }}>
                Every one of his <strong>21 Google reviews</strong> is five stars.
              </p>
            </div>
          </div>
          <a
            className="link-u"
            href="https://www.google.com/maps/place/Rakos+Resin+Limited/@53.3637586,-6.4883033,17z/data=!4m8!3m7!1s0xa0aa3d1cb66ddacf:0xda898448e745b785!8m2!3d53.3637586!4d-6.4883033!9m1!1b1"
            target="_blank"
            rel="noopener"
          >
            Read them all on Google →
          </a>
        </div>
      </div>
      <div className="marquees">
        {rows.map((row, i) => (
          <div className={`marquee${i === 1 ? " rev" : ""}`} key={i}>
            <div className="track-m">
              {[...row, ...row].map((r, k) => (
                <div aria-hidden={k >= row.length} key={k}>
                  <Card r={r} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
