import "./CtaSection.css";

type CtaSectionProps = {
  onContact: () => void;
};

function CtaSection({ onContact }: CtaSectionProps) {
  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <div className="container cta-section__inner">
        <div className="cta-section__copy">
          <h2 className="cta-section__title" id="cta-title">
            Un projet en tête ? Parlons-en <em>ensemble.</em>
          </h2>
          <p className="cta-section__note">Le premier échange est gratuit.</p>
        </div>
        <button
          className="cta-section__button"
          type="button"
          onClick={onContact}
        >
          <svg
            className="cta-section__button-border"
            viewBox="0 0 277 70"
            aria-hidden="true"
          >
            <rect x="5" y="5" rx="6" fill="none" width="266" height="58" />
          </svg>
          <span>Parler de mon projet</span>
        </button>
      </div>
    </section>
  );
}

export default CtaSection;
