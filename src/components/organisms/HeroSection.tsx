import { useRef } from "react";
import HeroParallax from "../molecules/HeroParallax";
import "./HeroSection.css";

type HeroSectionProps = {
  onContact: () => void;
};

function HeroSection({ onContact }: HeroSectionProps) {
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
            Votre projet,
            <br />
            conçu, codé,
            <br />
            <em>livré.</em>
          </h1>
          <p className="hero-section__subtitle">
            Sites sur mesure, CMS personnalisés et applications web pour les
            indépendants et les petites structures. Chaque projet est pensé pour
            durer : clair, rapide, facile à faire évoluer. Sans template.
          </p>
          <div className="hero-section__links">
            <button
              className="hero-section__link hero-section__link--primary"
              type="button"
              onClick={onContact}
            >
              Parler de mon projet
            </button>
            <a className="hero-section__link" href="#realisations">
              Voir les réalisations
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
