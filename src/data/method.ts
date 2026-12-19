import type { MethodStep } from "../types/content";

const methodSteps: MethodStep[] = [
  {
    id: "echange",
    title: "On échange",
    description:
      "Un appel ou une visio gratuite pour comprendre votre besoin, sans jargon.",
  },
  {
    id: "devis",
    title: "Vous recevez un devis écrit",
    description:
      "Il précise le périmètre, ce qui est inclus et ce qui ne l'est pas, le prix, le calendrier et le nombre d'allers-retours prévus.",
  },
  {
    id: "construction",
    title: "Vous validez, étape par étape",
    description: "Vous validez des écrans à chaque étape, pas du code.",
  },
  {
    id: "livraison",
    title: "Vous êtes en ligne, chez vous",
    description:
      "Mise en ligne sur vos propres comptes (domaine, hébergement), guide d'utilisation illustré, validation écrite.",
  },
  {
    id: "apres",
    title: "Et après ?",
    description:
      "30 jours de corrections incluses, puis une aide à la demande.",
  },
];

export const methodExpectation = {
  title: "Votre part",
  description:
    "Textes et images au bon format, dans les délais convenus. C'est ce qui conditionne le calendrier.",
};

export default methodSteps;
