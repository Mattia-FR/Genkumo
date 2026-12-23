export type BrandProfile = {
  label: string;
  url: string;
};

export const SITE_URL = "https://genkumo.fr";

export const SITE_HOME_URL = `${SITE_URL}/`;

export const BRAND_NAME = "Genkumo";

export const BRAND_DESCRIPTION =
  "Genkumo conçoit et développe des sites sur mesure, des CMS personnalisés et des applications web pour les indépendants et les petites structures. Un seul interlocuteur, du design au déploiement : devis écrit, validations à chaque étape, mise en ligne sur vos comptes, puis un suivi clair.";

/** Profils officiels de la marque (pas de profils personnels). Vide tant qu'aucun n'est maintenu. */
export const BRAND_PROFILES: readonly BrandProfile[] = [];

export const CONTACT_EMAIL = "contact@genkumo.fr";

export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`;

/** Clé publique Web3Forms : elle peut figurer dans le HTML client. */
export const WEB3FORMS_ACCESS_KEY = "e04ca0cb-5644-4327-b8a6-d6a789aea0c2";

export const LEGAL_PUBLISHER = {
  name: "Bouvier Mattia",
  status: "entrepreneur individuel",
  tradeName: BRAND_NAME,
  address: "64 rue Pierre Julien, 26200 Montélimar, France",
  email: CONTACT_EMAIL,
  phone: "06 47 41 77 43",
  phoneHref: "tel:+33647417743",
  siren: "130 921 802",
  register: "RNE",
  vatNotice: "TVA non applicable, art. 293 B du CGI",
  publicationDirector: "Bouvier Mattia",
} as const;

export const LEGAL_HOST = {
  name: "OVH SAS",
  address: "2 rue Kellermann, 59100 Roubaix, France",
  phone: "1007",
} as const;

/** Messagerie du domaine, d'après les enregistrements MX de genkumo.fr. */
export const LEGAL_MAIL_HOST = {
  name: "OVH SAS",
  service: "messagerie OVHcloud",
  location: "France",
} as const;

export const FORM_PROCESSOR = {
  name: "Web3Forms",
  operator: "Web3Creative",
  privacyUrl: "https://web3forms.com/privacy",
  dpaUrl: "https://web3forms.com/dpa",
} as const;

export const CNIL_COMPLAINT_URL = "https://www.cnil.fr/fr/plaintes";

export const PRIVACY_UPDATED_AT = "23 décembre 2026";

/**
 * Durées publiées dans la politique de confidentialité.
 * Les messages sans suite suivent le délai prospect du référentiel CNIL.
 */
export const PRIVACY_RETENTION = {
  unansweredRequest: "3 ans à compter du dernier contact de la personne",
  clientAccounting: "10 ans",
  formSubmissions: "3 ans",
  hostingLogs: "1 an",
} as const;

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function getStructuredData(logoSrc: string) {
  const organization: {
    "@type": "Organization";
    "@id": string;
    name: string;
    description: string;
    url: string;
    logo: string;
    email: string;
    areaServed: string;
    sameAs?: string[];
  } = {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: BRAND_NAME,
    description: BRAND_DESCRIPTION,
    url: SITE_HOME_URL,
    logo: new URL(logoSrc, SITE_HOME_URL).href,
    email: CONTACT_EMAIL,
    areaServed: "FR",
  };

  if (BRAND_PROFILES.length > 0) {
    organization.sameAs = BRAND_PROFILES.map((profile) => profile.url);
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: BRAND_NAME,
        url: SITE_HOME_URL,
        inLanguage: "fr",
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}
