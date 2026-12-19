import projects from "../../data/projects";
import ProjectCard from "../molecules/ProjectCard";
import "./ProjectsSection.css";

function ProjectsSection() {
  return (
    <section
      className="projects-section"
      id="realisations"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <p className="projects-section__label">Réalisations récentes</p>
        <h2 className="projects-section__title" id="projects-title">
          Des projets à l'image de leurs auteurs.
        </h2>
        <div className="projects-section__grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
