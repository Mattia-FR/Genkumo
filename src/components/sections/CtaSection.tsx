import { CONTACT_MAILTO } from "../../data/links";
import "./CtaSection.css";

function CtaSection() {
  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <div className="container cta-section__inner">
        <h2 className="cta-section__title" id="cta-title">
          Un projet en tête ? Parlons-en <em>ensemble.</em>
        </h2>
        <a className="cta-section__button" href={CONTACT_MAILTO}>
          Me contacter
        </a>
      </div>
    </section>
  );
}

export default CtaSection;
