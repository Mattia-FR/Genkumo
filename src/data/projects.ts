import hervePreview from "../assets/images/herve.webp";
import sariblogPreview from "../assets/images/sariblog.webp";
import type { Project } from "../types/content";

const projects: Project[] = [
  {
    id: "sariblog",
    title: "Sariblog",
    summary:
      "Blog et portfolio pour une illustratrice, avec une administration qu'elle gère seule.",
    description: [
      {
        label: "Le besoin",
        text: "Un espace à elle pour publier ses articles et montrer ses illustrations, avec un contrôle total sur ce qui s'affiche.",
      },
      {
        label: "Ce que j'ai construit",
        text: "Un blog-portfolio sur mesure avec une administration complète : articles, images, catégories, commentaires modérés, messages de contact. L'accès est sécurisé, avec des rôles administrateur et éditeur.",
      },
      {
        label: "Le résultat",
        text: "Une plateforme qu'elle gère seule, où rien n'apparaît publiquement sans validation. Bientôt en ligne.",
      },
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "React Router",
      "Zod",
      "Node.js",
      "Express",
      "MySQL",
      "mysql2",
      "JWT",
      "Argon2",
      "Multer",
      "Helmet",
      "express-rate-limit",
    ],
    highlights: [
      "SPA React Router + backoffice (articles, médias, taxonomie, modération) ; session et auth via React Context et client API avec rafraîchissement automatique du JWT.",
      "API REST sécurisée : JWT, contrôle des rôles, validation Zod, en-têtes Helmet, CORS et rate limiting sur les routes sensibles.",
      "CRUD et flux complets pour articles, images, tags, catégories, commentaires et messages de contact, avec uploads gérés côté serveur (Multer).",
    ],
    previewImage: sariblogPreview,
  },
  {
    id: "peintre",
    title: "Hervé Petit",
    summary:
      "Site d'artiste avec galeries, articles et livre d'or, que l'artiste alimente lui-même.",
    description: [
      {
        label: "Le besoin",
        text: "Présenter son travail par séries, parler de ses expositions, recevoir des messages, et pouvoir tenir le site à jour seul, sans passer par un développeur à chaque modification.",
      },
      {
        label: "Ce que j'ai construit",
        text: "Un site sur mesure dans l'univers de l'artiste, avec une galerie organisée en séries, des articles, un livre d'or modéré et un formulaire de contact. Un espace d'administration simple, livré avec un guide illustré pas à pas.",
      },
      {
        label: "Le résultat",
        text: "Un site en ligne sur herve-petit.com que l'artiste peut alimenter lui-même : ajouter des œuvres, publier un article, valider les messages de son livre d'or.",
        link: {
          href: "https://herve-petit.com/",
          label: "herve-petit.com",
        },
      },
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "React Router",
      "TanStack Query",
      "Node.js",
      "Express",
      "MySQL",
    ],
    highlights: [
      "API REST en couches (router → controller → model), routes publiques / admin séparées",
      "Auth JWT (access court + refresh en cookie httpOnly, rotation) et mots de passe en Argon2id",
      "Front : React 19, chargement des routes, TanStack Query, contenu riche sécurisé (DOMPurify), galerie type masonry",
    ],
    previewImage: hervePreview,
  },
];

export default projects;
