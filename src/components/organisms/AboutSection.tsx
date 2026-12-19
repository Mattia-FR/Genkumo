import logoImage from "../../assets/images/logo.webp";
import { BRAND_DESCRIPTION } from "../../data/identity";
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
          <img
            className="about-section__logo"
            src={logoImage}
            alt="Logo Genkumo"
            width={1254}
            height={1254}
          />
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
