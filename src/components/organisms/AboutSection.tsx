import { BRAND_DESCRIPTION } from "../../data/identity";
import Logo from "../atoms/Logo";
import "./AboutSection.css";

function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="container about-section__inner">
        <div className="about-section__content">
          <p className="about-section__label">À propos</p>
          <h2 className="about-section__title" id="about-title">
            On avance ensemble, du premier échange à la mise en ligne.
          </h2>
          <p className="about-section__text">{BRAND_DESCRIPTION}</p>
        </div>
        <div className="about-section__visual">
          <Logo className="about-section__logo" title="Logo Genkumo" />
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
