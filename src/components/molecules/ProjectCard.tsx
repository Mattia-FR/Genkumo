import { useModal } from "../../hooks/useModal";
import type { Project, ProjectDescriptionSection } from "../../types/content";
import Tag from "./Tag";
import "./ProjectCard.css";

function ProjectDescriptionText({
  section,
}: {
  section: ProjectDescriptionSection;
}) {
  const { text, link } = section;

  if (!link || !text.includes(link.label)) {
    return <p className="project-modal__section-text">{text}</p>;
  }

  const [before, after] = text.split(link.label);

  return (
    <p className="project-modal__section-text">
      {before}
      <a
        className="project-modal__section-link"
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {link.label}
        <span className="visually-hidden"> (nouvel onglet)</span>
      </a>
      {after}
    </p>
  );
}

const MAX_CARD_TAGS = 3;

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  const { open, modal } = useModal();
  const titleId = `project-modal-title-${project.id}`;

  return (
    <>
      <button type="button" className="project-card" onClick={open}>
        <div className="project-card__preview">
          <img
            className="project-card__preview-image"
            src={project.previewImage}
            alt={`Aperçu du projet ${project.title}`}
            loading="lazy"
          />
        </div>
        <div className="project-card__body">
          <h3 className="project-card__title">{project.title}</h3>
          <p className="project-card__description">{project.summary}</p>
          <div className="project-card__footer">
            <div className="project-card__tags">
              {project.stack.slice(0, MAX_CARD_TAGS).map((tech) => (
                <Tag key={tech} label={tech} />
              ))}
              {project.stack.length > MAX_CARD_TAGS && (
                <Tag label={`+${project.stack.length - MAX_CARD_TAGS}`} />
              )}
            </div>
            <span className="project-card__detail">Voir le détail →</span>
          </div>
        </div>
      </button>

      {modal(
        <div className="project-modal">
          <div className="project-modal__preview">
            <img
              className="project-modal__preview-image"
              src={project.previewImage}
              alt={`Aperçu du projet ${project.title}`}
            />
          </div>
          <div className="project-modal__body">
            <h3 className="project-modal__title" id={titleId}>
              {project.title}
            </h3>
            <div className="project-modal__description">
              {project.description.map((section) => (
                <div key={section.label} className="project-modal__section">
                  <p className="project-modal__section-label">
                    {section.label}
                  </p>
                  <ProjectDescriptionText section={section} />
                </div>
              ))}
            </div>
            <div className="project-modal__highlights">
              <p className="project-modal__highlights-label">Côté technique</p>
              <ul className="project-modal__highlights-list">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="project-modal__highlights-item"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
            <div className="project-modal__tags">
              {project.stack.map((tech) => (
                <Tag key={tech} label={tech} />
              ))}
            </div>
          </div>
        </div>,
        titleId,
      )}
    </>
  );
}

export default ProjectCard;
