import { CONTACT_MAILTO } from "../../data/identity";
import "./CtaSection.css";

function CtaSection() {
  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <div className="container cta-section__inner">
        <h2 className="cta-section__title" id="cta-title">
          Un projet en tête ? Parlons-en <em>ensemble.</em>
        </h2>
        <a className="cta-section__button" href={CONTACT_MAILTO}>
          <svg
            className="cta-section__button-border"
            viewBox="0 0 277 70"
            aria-hidden="true"
          >
            <rect
              x="5"
              y="5"
              rx="6"
              fill="none"
              width="266"
              height="58"
            />
          </svg>
          <span>Me contacter</span>
        </a>
      </div>
    </section>
  );
}

export default CtaSection;
