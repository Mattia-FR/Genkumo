import type { Project } from "../types/content";

const projects: Project[] = [
  {
    id: "herve-petit",
    title: "Hervé Petit — artiste peintre",
    subtitle: "Hervé Petit",
    description:
      "Site vitrine et galerie pour un artiste peintre — avec un CMS sur mesure pour gérer ses œuvres, ses articles et ses messages, sans intermédiaire.",
    stack: ["React", "Node.js", "TypeScript", "MySQL"],
    previewLabel: "Hervé Petit",
    previewBg: "var(--color-five)",
    previewColor: "var(--color-one)",
  },
  {
    id: "sari-eliott",
    title: "Sari Eliott — illustratrice",
    subtitle: "Sari Eliott",
    description:
      "Portfolio et blog pour une illustratrice — galerie filtrée par catégories, espace admin complet, système de commentaires modérés.",
    stack: ["React", "Node.js", "TypeScript", "MySQL"],
    previewLabel: "Sari Eliott",
    previewBg: "var(--color-five)",
    previewColor: "var(--color-one)",
  },
];

export default projects;
