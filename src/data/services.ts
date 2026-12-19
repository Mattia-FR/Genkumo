import type { Service } from "../types/content";

const services: Service[] = [
  {
    id: "site-vitrine",
    title: "Site vitrine",
    description:
      "Votre image mérite mieux qu'un template. Un site conçu sur mesure pour votre activité, et optimisé pour être trouvé.",
    icon: "layout",
  },
  {
    id: "cms-personnalise",
    title: "CMS personnalisé",
    description:
      "Gérez votre contenu vous-même, sans dépendre d'un outil générique. Un back-office construit pour vous, simple à prendre en main.",
    icon: "database",
  },
  {
    id: "application-fullstack",
    title: "Application web",
    description:
      "Un projet plus ambitieux ? Une application complète : l'interface, la logique et les données, avec une architecture pensée pour évoluer.",
    icon: "layers",
  },
];

export default services;
