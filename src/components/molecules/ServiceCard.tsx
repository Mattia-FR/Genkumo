import type { ServiceIcon } from "../../types/content";
import "./ServiceCard.css";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: ServiceIcon;
}

function ServiceIconSvg({ icon }: { icon: ServiceIcon }) {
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

function ServiceCard({ title, description, icon }: ServiceCardProps) {
  return (
    <article className="service-card">
      <div className="service-card__icon">
        <ServiceIconSvg icon={icon} />
      </div>
      <h3 className="service-card__title">{title}</h3>
      <p className="service-card__description">{description}</p>
    </article>
  );
}

export default ServiceCard;
