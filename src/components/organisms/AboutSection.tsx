import logoImage from "../../assets/images/logo.webp";
import "./AboutSection.css";

function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="container about-section__inner">
        <div className="about-section__content">
          <h2 className="about-section__label" id="about-title">
            À propos
          </h2>
          <p className="about-section__text">
            En reconversion depuis l'animation socioculturelle, j'ai appris à
            coder et je ne me suis pas arrêté là. Ce qui m'anime, c'est
            construire des choses qui fonctionnent — des systèmes cohérents, du
            code lisible, des interfaces qui ont du sens.
          </p>
          <p className="about-section__text">
            Basé en France, je travaille en remote avec des indépendants et des
            petites structures qui cherchent un interlocuteur unique — quelqu'un
            qui comprend autant le design que le déploiement.
          </p>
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
