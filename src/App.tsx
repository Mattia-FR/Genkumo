import { useCallback, useState } from "react";
import "./App.css";
import StructuredData from "./components/atoms/StructuredData";
import ContactForm, {
  CONTACT_FORM_TITLE_ID,
} from "./components/organisms/ContactForm";
import Footer from "./components/organisms/Footer";
import Header from "./components/organisms/Header";
import PrivacyPolicy, {
  PRIVACY_POLICY_TITLE_ID,
} from "./components/organisms/PrivacyPolicy";
import HomePage from "./components/pages/HomePage";
import { useModal } from "./hooks/useModal";

function App() {
  const { open, modal } = useModal({
    className: "modal--contact",
  });
  const { open: openPrivacy, modal: privacyModal } = useModal({
    className: "modal--privacy",
  });
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const openContact = useCallback(
    (project?: string) => {
      setSelectedProject(typeof project === "string" ? project : null);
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
      <Footer onPrivacy={openPrivacy} />
      {modal(
        <ContactForm
          selectedProject={selectedProject}
          onPrivacy={openPrivacy}
        />,
        CONTACT_FORM_TITLE_ID,
      )}
      {privacyModal(<PrivacyPolicy />, PRIVACY_POLICY_TITLE_ID)}
    </>
  );
}

export default App;
