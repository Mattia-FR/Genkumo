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
        <p className="services-section__label">Pour quel projet ?</p>
        <h2 className="services-section__title" id="services-title">
          Trois formats, selon votre besoin.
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
