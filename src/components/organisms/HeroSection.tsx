import { useRef } from "react";
import { CONTACT_MAILTO } from "../../data/identity";
import HeroParallax from "../molecules/HeroParallax";
import "./HeroSection.css";

function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={heroRef}
      className="hero-section"
      aria-labelledby="hero-title"
    >
      <div className="container hero-section__inner">
        <div className="hero-section__content">
          <p className="hero-section__tagline">
            Du design au déploiement, une seule main sur le projet.
          </p>
          <h1 className="hero-section__title" id="hero-title" tabIndex={-1}>
            Je conçois, je code, <em>je livre</em>.
          </h1>
          <p className="hero-section__subtitle">
            Chaque projet est pensé pour durer — clair, performant, facile à
            faire évoluer. Pas de template, pas de compromis.
          </p>
          <div className="hero-section__links">
            <a className="hero-section__link" href="#realisations">
              Voir les réalisations
            </a>
            <a className="hero-section__link" href={CONTACT_MAILTO}>
              Me contacter
            </a>
          </div>
        </div>
        <div className="hero-section__visual">
          <HeroParallax interactionRef={heroRef} />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
