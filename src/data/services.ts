import type { Service } from "../types/content";

const services: Service[] = [
  {
    id: "site-vitrine",
    title: "Site vitrine",
    description:
      "Votre image mérite mieux qu'un template. Je conçois des sites sur mesure, pensés pour votre activité et optimisés pour être trouvés.",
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
    title: "Application fullstack",
    description:
      "Un projet plus ambitieux ? Je construis des applications complètes — frontend, API, base de données — avec une architecture pensée pour évoluer.",
    icon: "layers",
  },
];

export default services;
