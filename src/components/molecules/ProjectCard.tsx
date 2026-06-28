import type { Project } from "../../types/content";
import Tag from "./Tag";
import "./ProjectCard.css";

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div
        className="project-card__preview"
        style={{
          backgroundColor: project.previewBg,
          color: project.previewColor,
        }}
      >
        <span className="project-card__preview-label">
          {project.previewLabel}
        </span>
      </div>
      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__description">{project.description}</p>
        <div className="project-card__tags">
          {project.stack.map((tech) => (
            <Tag key={tech} label={tech} />
          ))}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
