import {
  CONTACT_MAILTO,
  FORM_PROCESSOR,
  LEGAL_HOST,
  LEGAL_MAIL_HOST,
  LEGAL_PUBLISHER,
  PRIVACY_RETENTION,
  PRIVACY_UPDATED_AT,
} from "../../data/identity";
import "./PrivacyPolicy.css";

const PRIVACY_POLICY_TITLE_ID = "privacy-policy-title";
const CNIL_HOME_URL = "https://www.cnil.fr";

function PrivacyPolicy() {
  return (
    <div className="privacy-policy">
      <h2 className="privacy-policy__title" id={PRIVACY_POLICY_TITLE_ID}>
        Politique de confidentialité
      </h2>
      <p className="privacy-policy__updated">
        Genkumo · Dernière mise à jour : {PRIVACY_UPDATED_AT}
      </p>
      <p className="privacy-policy__intro">
        Cette page explique ce que deviennent les données personnelles que vous
        transmettez sur genkumo.fr.
      </p>

      <section
        className="privacy-policy__section"
        aria-labelledby="privacy-controller"
      >
        <h3 className="privacy-policy__heading" id="privacy-controller">
          Responsable du traitement
        </h3>
        <p>
          {LEGAL_PUBLISHER.name}, {LEGAL_PUBLISHER.status}, exerçant sous le nom
          commercial {LEGAL_PUBLISHER.tradeName} (SIREN {LEGAL_PUBLISHER.siren})
        </p>
        <p>{LEGAL_PUBLISHER.address}</p>
        <p>
          <a className="privacy-policy__link" href={CONTACT_MAILTO}>
            {LEGAL_PUBLISHER.email}
          </a>
          {" · "}
          <a className="privacy-policy__link" href={LEGAL_PUBLISHER.phoneHref}>
            {LEGAL_PUBLISHER.phone}
          </a>
        </p>
      </section>

      <section
        className="privacy-policy__section"
        aria-labelledby="privacy-data"
      >
        <h3 className="privacy-policy__heading" id="privacy-data">
          Données collectées
        </h3>
        <p>Le formulaire de contact recueille :</p>
        <ul className="privacy-policy__list">
          <li>
            obligatoirement : le type de projet, sa description, votre nom et
            votre adresse e-mail ;
          </li>
          <li>
            facultativement : votre budget, le délai souhaité et votre numéro de
            téléphone.
          </li>
        </ul>
        <p>
          Sans les informations obligatoires, votre demande ne peut pas être
          envoyée par le formulaire. Merci de ne pas y indiquer de données
          sensibles (santé, opinions, etc.).
        </p>
        <p>
          Lors de l'envoi, des données techniques peuvent aussi être
          enregistrées : adresse IP, navigateur, date et heure, page d'origine.
          L'hébergeur du site enregistre également des journaux de connexion.
        </p>
      </section>

      <section
        className="privacy-policy__section"
        aria-labelledby="privacy-purposes"
      >
        <h3 className="privacy-policy__heading" id="privacy-purposes">
          Finalités et bases légales
        </h3>
        <table className="privacy-policy__table">
          <caption className="visually-hidden">
            Finalités et bases légales des traitements
          </caption>
          <thead>
            <tr>
              <th scope="col">Finalité</th>
              <th scope="col">Base légale</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" data-label="Finalité">
                Répondre à votre demande et préparer un devis
              </th>
              <td data-label="Base légale">
                Mesures précontractuelles prises à votre demande
              </td>
            </tr>
            <tr>
              <th scope="row" data-label="Finalité">
                Protéger le formulaire contre les abus et le spam
              </th>
              <td data-label="Base légale">Intérêt légitime</td>
            </tr>
            <tr>
              <th scope="row" data-label="Finalité">
                Assurer le fonctionnement et la sécurité du site
              </th>
              <td data-label="Base légale">Intérêt légitime</td>
            </tr>
          </tbody>
        </table>
        <p>
          Vos données ne sont ni vendues, ni utilisées pour de la publicité ou
          une lettre d'information.
        </p>
      </section>

      <section
        className="privacy-policy__section"
        aria-labelledby="privacy-recipients"
      >
        <h3 className="privacy-policy__heading" id="privacy-recipients">
          Destinataires
        </h3>
        <ul className="privacy-policy__list">
          <li>{LEGAL_PUBLISHER.name}, qui traite votre demande.</li>
          <li>
            {FORM_PROCESSOR.name} ({FORM_PROCESSOR.operator}, Inde), qui
            réceptionne, stocke et transmet les messages du formulaire, avec ses
            propres sous-traitants, notamment pour l'hébergement et le filtrage
            du spam.
          </li>
          <li>{LEGAL_MAIL_HOST.name}, qui héberge la boîte de réception.</li>
          <li>{LEGAL_HOST.name}, qui héberge le site.</li>
        </ul>
      </section>

      <section
        className="privacy-policy__section"
        aria-labelledby="privacy-retention"
      >
        <h3 className="privacy-policy__heading" id="privacy-retention">
          Durées de conservation
        </h3>
        <table className="privacy-policy__table">
          <caption className="visually-hidden">
            Durées de conservation des données
          </caption>
          <thead>
            <tr>
              <th scope="col">Données</th>
              <th scope="col">Durée</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" data-label="Données">
                Messages conservés par {FORM_PROCESSOR.name}
              </th>
              <td data-label="Durée">{PRIVACY_RETENTION.formSubmissions}</td>
            </tr>
            <tr>
              <th scope="row" data-label="Données">
                Échanges sans suite
              </th>
              <td data-label="Durée">{PRIVACY_RETENTION.unansweredRequest}</td>
            </tr>
            <tr>
              <th scope="row" data-label="Données">
                Journaux de connexion du site
              </th>
              <td data-label="Durée">{PRIVACY_RETENTION.hostingLogs}</td>
            </tr>
          </tbody>
        </table>
        <p>
          Si votre demande aboutit à un contrat, les données nécessaires à son
          suivi et à la facturation sont conservées pendant les durées imposées
          par la loi.
        </p>
      </section>

      <section
        className="privacy-policy__section"
        aria-labelledby="privacy-transfers"
      >
        <h3 className="privacy-policy__heading" id="privacy-transfers">
          Transferts hors de l'Union européenne
        </h3>
        <p>
          L'envoi du formulaire entraîne un traitement de vos données hors de
          l'Union européenne par {FORM_PROCESSOR.name} et certains de ses
          sous-traitants. {FORM_PROCESSOR.name} et certains de ses
          sous-traitants sont situés hors de l'Union européenne, notamment en
          Inde et aux États-Unis.
        </p>
      </section>

      <section
        className="privacy-policy__section"
        aria-labelledby="privacy-rights"
      >
        <h3 className="privacy-policy__heading" id="privacy-rights">
          Vos droits
        </h3>
        <p>
          Vous pouvez demander l'accès à vos données, leur rectification, leur
          effacement ou la limitation de leur traitement. Vous pouvez vous
          opposer aux traitements fondés sur l'intérêt légitime, et demander la
          portabilité des données que vous avez fournies dans le cadre d'une
          demande précontractuelle. Vous pouvez aussi définir des directives sur
          le sort de vos données après votre décès.
        </p>
        <p>
          Pour exercer ces droits, écrivez à{" "}
          <a className="privacy-policy__link" href={CONTACT_MAILTO}>
            {LEGAL_PUBLISHER.email}
          </a>{" "}
          ou à l'adresse postale indiquée plus haut. Une réponse vous est
          apportée dans un délai d'un mois, qui peut être prolongé dans les cas
          prévus par le RGPD.
        </p>
        <p>
          Si vous estimez que vos droits ne sont pas respectés, vous pouvez
          adresser une réclamation à la CNIL (
          <a
            className="privacy-policy__link"
            href={CNIL_HOME_URL}
            rel="noreferrer"
            target="_blank"
          >
            cnil.fr
          </a>
          ), 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07.
        </p>
      </section>

      <section
        className="privacy-policy__section"
        aria-labelledby="privacy-cookies"
      >
        <h3 className="privacy-policy__heading" id="privacy-cookies">
          Cookies
        </h3>
        <p>
          Ce site n'utilise ni cookies publicitaires, ni outil de mesure
          d'audience.
        </p>
      </section>
    </div>
  );
}

export { PRIVACY_POLICY_TITLE_ID };
export default PrivacyPolicy;
