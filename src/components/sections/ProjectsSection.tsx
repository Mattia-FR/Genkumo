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
        <h2 className="projects-section__label" id="projects-title">
          Réalisations récentes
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
