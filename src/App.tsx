import "./App.css";
import StructuredData from "./components/atoms/StructuredData";
import Footer from "./components/organisms/Footer";
import Header from "./components/organisms/Header";
import HomePage from "./components/pages/HomePage";

function App() {
  return (
    <>
      <StructuredData />
      <a href="#hero-title" className="skip-link visually-hidden">
        Aller au contenu
      </a>
      <Header />
      <main className="main-content">
        <HomePage />
      </main>
      <Footer />
    </>
  );
}

export default App;
