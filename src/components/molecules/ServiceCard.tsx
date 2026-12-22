import { useModal } from "../../hooks/useModal";
import type { Service } from "../../types/content";
import "./ServiceCard.css";

type ServiceCardProps = {
  service: Service;
  onContact: (project: string) => void;
};

function ServiceIconSvg({ icon }: { icon: Service["icon"] }) {
  if (icon === "page") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="5"
          y="3"
          width="14"
          height="18"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M8 8h8M8 12h8M8 16h5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (icon === "layout") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="3"
          y="3"
          width="8"
          height="8"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          x="13"
          y="3"
          width="8"
          height="8"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          x="3"
          y="13"
          width="18"
          height="8"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  if (icon === "database") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <ellipse
          cx="12"
          cy="6"
          rx="8"
          ry="3"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3L3 8l9 5 9-5-9-5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M3 13l9 5 9-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M3 18l9 5 9-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ServiceCard({ service, onContact }: ServiceCardProps) {
  const { open, close, modal } = useModal();
  const titleId = `service-modal-title-${service.id}`;
  const {
    title,
    price,
    idealFor,
    criteria,
    audience,
    includesLabel,
    includes,
    excludes,
    note,
    icon,
  } = service;

  const handleTalkAboutProject = () => {
    close();
    onContact(title);
  };

  return (
    <>
      <button type="button" className="service-card" onClick={open}>
        <div className="service-card__icon">
          <ServiceIconSvg icon={icon} />
        </div>
        <h3 className="service-card__title">{title}</h3>
        <p className="service-card__price">{price}</p>
        <p className="service-card__ideal">
          <span className="service-card__ideal-label">Idéal pour</span>{" "}
          {idealFor}
        </p>
        <ul className="service-card__criteria">
          {criteria.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <span className="service-card__detail">Voir le détail →</span>
      </button>

      {modal(
        <div className="service-modal">
          <div className="service-modal__body">
            <h3 className="service-modal__title" id={titleId}>
              {title}
            </h3>
            <p className="service-modal__price">{price}</p>
            <p className="service-modal__audience">
              <span className="service-modal__audience-label">Pour qui ?</span>{" "}
              {audience}
            </p>
            <div className="service-modal__details">
              <p className="service-modal__list-label">{includesLabel}</p>
              <ul className="service-modal__list">
                {includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {excludes && excludes.length > 0 ? (
                <>
                  <p className="service-modal__list-label">Non inclus</p>
                  <ul className="service-modal__list">
                    {excludes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              ) : null}
              {note ? <p className="service-modal__note">{note}</p> : null}
            </div>
            <button
              type="button"
              className="service-modal__cta"
              onClick={handleTalkAboutProject}
            >
              Parler de ce projet →
            </button>
          </div>
        </div>,
        titleId,
      )}
    </>
  );
}

export default ServiceCard;
