import AboutSection from "../organisms/AboutSection";
import CtaSection from "../organisms/CtaSection";
import HeroSection from "../organisms/HeroSection";
import ProjectsSection from "../organisms/ProjectsSection";
import ServicesSection from "../organisms/ServicesSection";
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
