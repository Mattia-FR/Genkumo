import AboutSection from "../sections/AboutSection";
import CtaSection from "../sections/CtaSection";
import HeroSection from "../sections/HeroSection";
import ProjectsSection from "../sections/ProjectsSection";
import ServicesSection from "../sections/ServicesSection";
import "./HomePage.css";

function HomePage() {
  return (
    <div className="home-page">
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <AboutSection />
      <CtaSection />
    </div>
  );
}

export default HomePage;
