import { useModal } from "../../hooks/useModal";
import type { Project, ProjectDescriptionSection } from "../../types/content";
import Tag from "./Tag";
import "./ProjectCard.css";

const MAX_CARD_TECHS = 3;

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

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  const { open, modal } = useModal();
  const titleId = `project-modal-title-${project.id}`;

  return (
    <>
      <article className="project-card">
        <div className="project-card__preview">
          <img
            className="project-card__preview-image"
            src={project.previewImage}
            alt={`Aperçu du projet ${project.title}`}
            loading="lazy"
          />
        </div>
        <div className="project-card__body">
          <h3 className="project-card__title">
            <button type="button" className="project-card__open" onClick={open}>
              {project.title}
              <span className="visually-hidden"> — Découvrir le projet</span>
            </button>
          </h3>
          <p className="project-card__description">{project.summary}</p>
          <div className="project-card__footer">
            <p className="project-card__stack">
              {project.stack.slice(0, MAX_CARD_TECHS).join(" · ")}
            </p>
            <span className="project-card__detail">Découvrir le projet →</span>
          </div>
        </div>
      </article>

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
            <details className="project-modal__highlights">
              <summary className="project-modal__highlights-label">
                Pour les curieux
              </summary>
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
              <div className="project-modal__tags">
                {project.stack.map((tech) => (
                  <Tag key={tech} label={tech} />
                ))}
              </div>
            </details>
          </div>
        </div>,
        titleId,
      )}
    </>
  );
}

export default ProjectCard;
