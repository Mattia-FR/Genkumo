import "./App.css";
import Footer from "./components/organisms/Footer";
import Header from "./components/organisms/Header";
import HomePage from "./components/pages/HomePage";

function App() {
  return (
    <>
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
