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
        label: "La réponse",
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
      "Elle publie et organise son contenu elle-même : articles, images, catégories et commentaires (React, React Router).",
      "L'accès à l'administration est protégé : sessions courtes, rôles, et garde-fous contre les abus (JWT, Helmet, limitation de débit).",
      "Rien n'est publié sans son accord : articles, images, tags, commentaires et messages restent sous son contrôle, y compris les envois de fichiers (API, Multer).",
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
        label: "La réponse",
        text: "Un site sur mesure dans l'univers de l'artiste : une galerie organisée en séries, des articles, un livre d'or modéré et un formulaire de contact. Un espace d'administration simple, livré avec un guide illustré pas à pas.",
      },
      {
        label: "Le résultat",
        text: "Un site en ligne sur herve-petit.com, que l'artiste alimente lui-même : il ajoute des œuvres, publie un article, valide les messages de son livre d'or.",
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
      "Le site reste clair à faire évoluer : pages publiques et espace d'administration séparés (API REST en couches).",
      "Une connexion sécurisée : sessions courtes renouvelées automatiquement (JWT, refresh en cookie httpOnly) et mots de passe hachés (Argon2id).",
      "Une navigation fluide et un contenu maîtrisé : pages chargées à la demande, galerie en mosaïque, textes riches filtrés (React, TanStack Query, DOMPurify).",
    ],
    previewImage: hervePreview,
  },
];

export default projects;
