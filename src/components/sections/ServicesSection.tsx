import services from "../../data/services";
import ServiceCard from "../molecules/ServiceCard";
import "./ServicesSection.css";

function ServicesSection() {
  return (
    <section
      className="services-section"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="container">
        <h2 className="services-section__label" id="services-title">
          Ce que je construis
        </h2>
        <div className="services-section__grid">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
