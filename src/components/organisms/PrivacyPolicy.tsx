import {
  CNIL_COMPLAINT_URL,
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

function PrivacyPolicy() {
  return (
    <div className="privacy-policy">
      <h2 className="privacy-policy__title" id={PRIVACY_POLICY_TITLE_ID}>
        Données personnelles
      </h2>
      <p className="privacy-policy__updated">
        Dernière mise à jour : {PRIVACY_UPDATED_AT}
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
          commercial {LEGAL_PUBLISHER.tradeName}.
        </p>
        <p>Adresse : {LEGAL_PUBLISHER.address}</p>
        <p>
          Email :{" "}
          <a className="privacy-policy__link" href={CONTACT_MAILTO}>
            {LEGAL_PUBLISHER.email}
          </a>
        </p>
        <p>
          Téléphone :{" "}
          <a className="privacy-policy__link" href={LEGAL_PUBLISHER.phoneHref}>
            {LEGAL_PUBLISHER.phone}
          </a>
        </p>
        <p>
          Aucun délégué à la protection des données n'a été désigné. Pour toute
          question sur vos données, écrivez à {LEGAL_PUBLISHER.email}.
        </p>
      </section>

      <section
        className="privacy-policy__section"
        aria-labelledby="privacy-data"
      >
        <h3 className="privacy-policy__heading" id="privacy-data">
          Données collectées
        </h3>
        <p>Le site peut traiter les données suivantes :</p>
        <ul className="privacy-policy__list">
          <li>
            via le formulaire de contact : nom, adresse e-mail, type de projet
            et description de la demande, ainsi que, s'ils sont fournis, le
            numéro de téléphone, la tranche de budget et le délai souhaité ;
          </li>
          <li>
            via un e-mail ou un appel : les coordonnées et le contenu que vous
            communiquez ;
          </li>
          <li>
            lors de l'envoi du formulaire : des données techniques liées à la
            soumission, notamment l'adresse IP, le navigateur, la date et la
            page d'origine ;
          </li>
          <li>
            lors de la consultation du site : des journaux de connexion tenus
            par l'hébergeur, notamment l'adresse IP, la date et la page
            demandée.
          </li>
        </ul>
        <p>
          Le site ne propose ni compte, ni newsletter, ni paiement en ligne.
        </p>
      </section>

      <section
        className="privacy-policy__section"
        aria-labelledby="privacy-purposes"
      >
        <h3 className="privacy-policy__heading" id="privacy-purposes">
          Finalités et bases légales
        </h3>
        <ul className="privacy-policy__list">
          <li>
            Répondre à votre demande, échanger sur votre projet et, le cas
            échéant, établir un devis : mesures précontractuelles prises à votre
            demande.
          </li>
          <li>
            Assurer le suivi d'un échange commercial lorsqu'aucun contrat n'est
            encore conclu : intérêt légitime à répondre aux personnes qui ont
            sollicité un projet.
          </li>
          <li>
            Exécuter un contrat, facturer et conserver les pièces
            correspondantes, si une prestation est ensuite conclue : exécution
            du contrat et obligation légale.
          </li>
          <li>
            Faire fonctionner le site, prévenir le spam et assurer la sécurité :
            intérêt légitime.
          </li>
          <li>
            Conserver les journaux de connexion de l'hébergement : obligation
            légale applicable à l'hébergeur.
          </li>
        </ul>
        <p>
          Les données du formulaire ne sont pas utilisées pour une newsletter ni
          cédées à des fins publicitaires.
        </p>
      </section>

      <section
        className="privacy-policy__section"
        aria-labelledby="privacy-required"
      >
        <h3 className="privacy-policy__heading" id="privacy-required">
          Champs obligatoires
        </h3>
        <p>
          Le type de projet, la description, le nom et l'adresse e-mail sont
          nécessaires pour traiter la demande. Sans ces informations, le message
          ne peut pas être envoyé. Le téléphone, le budget et le délai sont
          facultatifs.
        </p>
      </section>

      <section
        className="privacy-policy__section"
        aria-labelledby="privacy-recipients"
      >
        <h3 className="privacy-policy__heading" id="privacy-recipients">
          Destinataires
        </h3>
        <p>Les données sont destinées à {LEGAL_PUBLISHER.name}.</p>
        <p>Elles peuvent aussi être traitées par les prestataires suivants :</p>
        <ul className="privacy-policy__list">
          <li>
            {FORM_PROCESSOR.name}, opéré par {FORM_PROCESSOR.operator}, pour
            acheminer le formulaire jusqu'à la boîte {LEGAL_PUBLISHER.email} ;
          </li>
          <li>
            {LEGAL_HOST.name}, pour l'hébergement du site et la{" "}
            {LEGAL_MAIL_HOST.service} ;
          </li>
          <li>
            les sous-traitants de {FORM_PROCESSOR.name} chargés de
            l'infrastructure, de la sécurité et du filtrage du spam.
          </li>
        </ul>
      </section>

      <section
        className="privacy-policy__section"
        aria-labelledby="privacy-transfers"
      >
        <h3 className="privacy-policy__heading" id="privacy-transfers">
          Transferts hors Union européenne
        </h3>
        <p>
          {FORM_PROCESSOR.operator} est établi en Inde. L'envoi du formulaire
          peut donc entraîner un traitement hors de l'Union européenne.{" "}
          {FORM_PROCESSOR.name} indique encadrer ces transferts par les clauses
          contractuelles types de la Commission européenne, lorsque celles-ci
          s'appliquent.
        </p>
        <p>
          Le filtrage anti-spam peut aussi transmettre l'adresse IP et l'adresse
          e-mail de la personne qui envoie le formulaire à des prestataires
          situés hors de l'Union européenne.
        </p>
        <p>
          Pour en savoir plus :{" "}
          <a
            className="privacy-policy__link"
            href={FORM_PROCESSOR.privacyUrl}
            rel="noreferrer"
            target="_blank"
          >
            politique de confidentialité de {FORM_PROCESSOR.name}
          </a>{" "}
          et{" "}
          <a
            className="privacy-policy__link"
            href={FORM_PROCESSOR.dpaUrl}
            rel="noreferrer"
            target="_blank"
          >
            accord de sous-traitance
          </a>
          .
        </p>
        <p>
          L'hébergement du site et la messagerie sont assurés par{" "}
          {LEGAL_HOST.name}, en {LEGAL_MAIL_HOST.location}.
        </p>
      </section>

      <section
        className="privacy-policy__section"
        aria-labelledby="privacy-retention"
      >
        <h3 className="privacy-policy__heading" id="privacy-retention">
          Durées de conservation
        </h3>
        <ul className="privacy-policy__list">
          <li>
            Demande sans suite : le temps du traitement, puis au plus{" "}
            {PRIVACY_RETENTION.unansweredRequest}.
          </li>
          <li>
            Dossier client : pendant la relation contractuelle. Les pièces
            comptables sont ensuite conservées{" "}
            {PRIVACY_RETENTION.clientAccounting}.
          </li>
          <li>
            Soumissions conservées par {FORM_PROCESSOR.name} :{" "}
            {PRIVACY_RETENTION.formSubmissions} par défaut, sauf suppression
            anticipée.
          </li>
          <li>
            Journaux de connexion de l'hébergeur :{" "}
            {PRIVACY_RETENTION.hostingLogs}.
          </li>
        </ul>
      </section>

      <section
        className="privacy-policy__section"
        aria-labelledby="privacy-cookies"
      >
        <h3 className="privacy-policy__heading" id="privacy-cookies">
          Cookies et traceurs
        </h3>
        <p>
          Le site n'utilise pas de cookies de mesure d'audience, de publicité ni
          de contenus tiers. Les polices sont hébergées sur le site.
        </p>
        <p>
          Aucun bandeau de consentement n'est donc affiché. Des données
          techniques de connexion peuvent néanmoins être traitées par
          l'hébergeur. L'envoi du formulaire implique un appel au service{" "}
          {FORM_PROCESSOR.name}.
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
          effacement ou la limitation de leur traitement. Lorsque le traitement
          repose sur l'intérêt légitime, vous pouvez vous y opposer. Lorsque le
          traitement repose sur des mesures précontractuelles ou un contrat et
          qu'il est automatisé, vous pouvez demander la portabilité des données
          que vous avez fournies.
        </p>
        <p>
          Pour exercer ces droits, écrivez à{" "}
          <a className="privacy-policy__link" href={CONTACT_MAILTO}>
            {LEGAL_PUBLISHER.email}
          </a>
          . Une réponse vous sera apportée dans un délai d'un mois.
        </p>
        <p>
          Si vous estimez, après nous avoir contactés, que vos droits ne sont
          pas respectés, vous pouvez adresser une réclamation à la CNIL :{" "}
          <a
            className="privacy-policy__link"
            href={CNIL_COMPLAINT_URL}
            rel="noreferrer"
            target="_blank"
          >
            cnil.fr/fr/plaintes
          </a>
          .
        </p>
        <p>
          Aucune décision automatisée produisant des effets juridiques n'est
          prise à partir de ces données.
        </p>
      </section>
    </div>
  );
}

export { PRIVACY_POLICY_TITLE_ID };
export default PrivacyPolicy;
