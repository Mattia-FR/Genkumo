import type { Service, ServiceConditions } from "../types/content";

const services: Service[] = [
  {
    id: "site-onepage",
    title: "Site onepage",
    pricePrefix: "À partir de",
    price: "700 €",
    idealFor: "présenter une activité sur une seule page.",
    criteria: [
      "1 page",
      "Contenus non modifiables par vous",
      "Défilement d’une page",
    ],
    audience:
      "Pour présenter une activité, un service ou un projet sur une seule page, organisée en plusieurs sections.",
    includesLabel: "Inclus",
    includes: [
      "Conception et développement d’une page unique, structurée selon vos besoins",
      "Affichage adapté à l’ordinateur, à la tablette et au mobile",
      "Intégration de vos textes et photos",
      "Formulaire de contact simple, si nécessaire",
      "Optimisation technique et référencement (SEO) de base",
    ],
    excludes: [
      "Fonctionnalités complexes",
      "Espace membre",
      "Gestion des contenus en autonomie",
    ],
    icon: "page",
  },
  {
    id: "site-vitrine",
    title: "Site vitrine",
    pricePrefix: "À partir de",
    price: "1 500 €",
    idealFor: "présenter une entreprise sur plusieurs pages.",
    criteria: [
      "Jusqu’à 5 pages",
      "Contenus non modifiables par vous",
      "Navigation entre les pages",
    ],
    audience:
      "Pour présenter votre entreprise, vos services et vos informations pratiques sur plusieurs pages.",
    includesLabel: "Inclus",
    includes: [
      "Jusqu’à 5 pages",
      "Conception de l’arborescence (le plan du site)",
      "Design personnalisé, adapté à tous les écrans",
      "Intégration de vos textes et photos",
      "Formulaire de contact",
      "Navigation et interactions adaptées",
      "Optimisation technique et SEO de base",
    ],
    icon: "layout",
  },
  {
    id: "site-cms",
    title: "Site avec CMS",
    pricePrefix: "À partir de",
    price: "2 200 €",
    idealFor: "modifier vos contenus vous-même.",
    criteria: [
      "Jusqu’à 5 pages",
      "Vous modifiez vos contenus",
      "Interface d’administration",
    ],
    audience:
      "Pour modifier vous-même vos contenus, sans intervention technique.",
    includesLabel: "Inclus",
    includes: [
      "Les prestations du site vitrine, jusqu’à 5 pages",
      "Un système de gestion de contenu (CMS) avec son interface d’administration",
      "La gestion autonome de vos textes, images et articles",
      "Une formation à la prise en main",
    ],
    icon: "database",
  },
  {
    id: "application-web",
    title: "Application web",
    price: "Sur devis",
    idealFor: "un outil ou un besoin métier spécifique.",
    criteria: [
      "Interface sur mesure",
      "Gestion des utilisateurs et des données",
      "Mise en production comprise",
    ],
    audience:
      "Pour un besoin fonctionnel spécifique : outil de gestion interne, tableau de bord personnalisé, plateforme interactive, espace client, application métier ou outil de réservation.",
    includesLabel: "Prestations possibles",
    includes: [
      "Analyse des besoins et définition des fonctionnalités",
      "Conception de l’architecture",
      "Développement de l’interface et de la partie serveur",
      "Gestion des utilisateurs et des données",
      "Intégration de services tiers",
      "Déploiement et mise en production",
    ],
    note: "Le tarif dépend de la complexité et du périmètre de votre projet.",
    icon: "layers",
  },
];

export const serviceConditions: ServiceConditions = {
  title: "Conditions communes",
  items: [
    "Vous fournissez les textes et les photos.",
    "L’hébergement et le nom de domaine ne sont pas compris.",
    "La maintenance fait l’objet d’une prestation séparée.",
    "Deux séries de corrections sont incluses pour les sites onepage, vitrine et CMS.",
    "Le SEO de base ne garantit pas une position dans les moteurs de recherche.",
    "Le prix définitif est précisé dans le devis.",
  ],
};

export default services;
