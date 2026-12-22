import { LEGAL_PUBLISHER } from "../../data/identity";
import services, { serviceConditions } from "../../data/services";
import ServiceCard from "../molecules/ServiceCard";
import "./ServicesSection.css";

type ServicesSectionProps = {
  onContact: (project: string) => void;
};

function ServicesSection({ onContact }: ServicesSectionProps) {
  return (
    <section
      className="services-section"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="container">
        <p className="services-section__label">Pour quel projet ?</p>
        <h2 className="services-section__title" id="services-title">
          Quatre formats, selon votre besoin.
        </h2>
        <p className="services-section__intro">
          Prix de départ · {LEGAL_PUBLISHER.vatNotice}
        </p>
        <div className="services-section__grid">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onContact={onContact}
            />
          ))}
        </div>
        <div className="services-section__conditions">
          <h3 className="services-section__conditions-title">
            {serviceConditions.title}
          </h3>
          <ul className="services-section__conditions-list">
            {serviceConditions.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
