import AboutSection from "../organisms/AboutSection";
import CtaSection from "../organisms/CtaSection";
import HeroSection from "../organisms/HeroSection";
import MethodSection from "../organisms/MethodSection";
import ProjectsSection from "../organisms/ProjectsSection";
import ServicesSection from "../organisms/ServicesSection";
import "./HomePage.css";

type HomePageProps = {
  onContact: (project?: string) => void;
};

function HomePage({ onContact }: HomePageProps) {
  return (
    <div className="home-page">
      <HeroSection onContact={onContact} />
      <ServicesSection onContact={onContact} />
      <ProjectsSection />
      <MethodSection />
      <AboutSection />
      <CtaSection onContact={onContact} />
    </div>
  );
}

export default HomePage;
