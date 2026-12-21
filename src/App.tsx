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

  return (
    <>
      <StructuredData />
      <a href="#hero-title" className="skip-link visually-hidden">
        Aller au contenu
      </a>
      <Header onContact={open} />
      <main className="main-content">
        <HomePage onContact={open} />
      </main>
      <Footer />
      {modal(<ContactForm />, CONTACT_FORM_TITLE_ID)}
    </>
  );
}

export default App;
