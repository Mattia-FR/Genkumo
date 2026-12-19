import {
  CONTACT_MAILTO,
  LEGAL_HOST,
  LEGAL_PUBLISHER,
} from "../../data/identity";
import "./LegalNotice.css";

const LEGAL_NOTICE_TITLE_ID = "legal-notice-title";

function LegalNotice() {
  return (
    <div className="legal-notice">
      <h2 className="legal-notice__title" id={LEGAL_NOTICE_TITLE_ID}>
        Mentions légales
      </h2>

      <section className="legal-notice__section" aria-labelledby="legal-editor">
        <h3 className="legal-notice__heading" id="legal-editor">
          Éditeur du site
        </h3>
        <p>
          {LEGAL_PUBLISHER.name}, {LEGAL_PUBLISHER.status}, exerçant sous le nom
          commercial {LEGAL_PUBLISHER.tradeName}.
        </p>
        <p>Adresse : {LEGAL_PUBLISHER.address}</p>
        <p>
          Email :{" "}
          <a className="legal-notice__link" href={CONTACT_MAILTO}>
            {LEGAL_PUBLISHER.email}
          </a>
        </p>
        <p>
          Téléphone :{" "}
          <a className="legal-notice__link" href={LEGAL_PUBLISHER.phoneHref}>
            {LEGAL_PUBLISHER.phone}
          </a>
        </p>
        <p>
          SIREN : {LEGAL_PUBLISHER.siren} — immatriculé au{" "}
          {LEGAL_PUBLISHER.register}
        </p>
        <p>{LEGAL_PUBLISHER.vatNotice}</p>
        <p>
          Directeur de la publication : {LEGAL_PUBLISHER.publicationDirector}
        </p>
      </section>

      <section className="legal-notice__section" aria-labelledby="legal-host">
        <h3 className="legal-notice__heading" id="legal-host">
          Hébergeur
        </h3>
        <p>{LEGAL_HOST.name}</p>
        <p>{LEGAL_HOST.address}</p>
        <p>Téléphone : {LEGAL_HOST.phone}</p>
      </section>
    </div>
  );
}

export { LEGAL_NOTICE_TITLE_ID };
export default LegalNotice;
