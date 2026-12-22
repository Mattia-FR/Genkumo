import { useCallback, useState } from "react";
import "./App.css";
import StructuredData from "./components/atoms/StructuredData";
import ContactForm, {
  CONTACT_FORM_TITLE_ID,
} from "./components/organisms/ContactForm";
import Footer from "./components/organisms/Footer";
import Header from "./components/organisms/Header";
import HomePage from "./components/pages/HomePage";
import { useModal } from "./hooks/useModal";

function App() {
  const { open, modal } = useModal({
    className: "modal--contact",
  });
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const openContact = useCallback(
    (project?: string) => {
      setSelectedProject(project ?? null);
      // Ouvre après le commit pour que ContactForm lise le bon projet.
      queueMicrotask(() => {
        open();
      });
    },
    [open],
  );

  return (
    <>
      <StructuredData />
      <a href="#hero-title" className="skip-link visually-hidden">
        Aller au contenu
      </a>
      <Header onContact={openContact} />
      <main className="main-content">
        <HomePage onContact={openContact} />
      </main>
      <Footer />
      {modal(
        <ContactForm selectedProject={selectedProject} />,
        CONTACT_FORM_TITLE_ID,
      )}
    </>
  );
}

export default App;
