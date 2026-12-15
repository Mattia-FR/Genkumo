import hervePreview from "../assets/images/herve.webp";
import sariblogPreview from "../assets/images/sariblog.webp";
import type { Project } from "../types/content";

const projects: Project[] = [
  {
    id: "sariblog",
    title: "Sariblog",
    description:
      "CMS blog/portfolio fullstack en TypeScript pour une illustratrice : SPA React (Vite) avec espace d'administration, reliée à une API REST Node.js/Express et une base MySQL. Authentification JWT (access token + refresh en cookie HttpOnly), rôles admin/éditeur et modération du contenu exposé au public.",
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
    description:
      "Site vitrine pour l'artiste Hervé Petit : galerie, articles, contact et livre d'or, avec un back-office sécurisé. Frontend React (Vite) branché sur une API REST Express et une base MySQL.",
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
